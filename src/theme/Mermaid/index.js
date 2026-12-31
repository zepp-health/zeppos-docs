import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import OriginalMermaid from '@theme-original/Mermaid';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.scss';

const MIN_SCALE = 0.25;
const MAX_SCALE = 5;
const ZOOM_FACTOR = 1.25;
const WHEEL_ZOOM_FACTOR = 1.15;
const INITIAL_FIT_MIN = 0.35;
const INITIAL_FIT_MAX = 2;
const VIEWPORT_PADDING = 48;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function ExpandIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false">
      <path
        d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.5 2.5L9 7M2.5 13.5L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MermaidLightboxModal({mermaidProps, onClose}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({x: 0, y: 0});
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const stageContentRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const activeSvgRef = useRef(null);
  const fitScaleRef = useRef(1);
  const scaleRef = useRef(1);
  const offsetRef = useRef({x: 0, y: 0});
  const backdropPointerDownRef = useRef(false);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startOffsetX: 0,
    startOffsetY: 0,
  });

  const labelDialog = translate({
    id: 'theme.Mermaid.dialogAriaLabel',
    message: 'Diagram preview',
    description: 'Accessible label for the expanded Mermaid diagram dialog',
  });
  const labelHint = translate({
    id: 'theme.Mermaid.controlsHint',
    message: 'Drag to pan · Scroll to zoom · Double-click to toggle',
    description: 'Short usage hint shown in the Mermaid lightbox toolbar',
  });
  const labelZoomOut = translate({
    id: 'theme.Mermaid.zoomOut',
    message: 'Zoom out',
    description: 'Label for the zoom out button in the Mermaid lightbox',
  });
  const labelZoomIn = translate({
    id: 'theme.Mermaid.zoomIn',
    message: 'Zoom in',
    description: 'Label for the zoom in button in the Mermaid lightbox',
  });
  const labelZoomActual = translate({
    id: 'theme.Mermaid.zoomActual',
    message: '100%',
    description: 'Label for resetting Mermaid diagram zoom to 100%',
  });
  const labelZoomReset = translate({
    id: 'theme.Mermaid.zoomReset',
    message: 'Fit',
    description: 'Label for fitting the Mermaid diagram to the viewport',
  });
  const labelClose = translate({
    id: 'theme.Mermaid.close',
    message: 'Close',
    description: 'Label for the close button in the Mermaid lightbox',
  });

  const setScaleAndOffset = useCallback((nextScale, nextOffset) => {
    const clampedScale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
    scaleRef.current = clampedScale;
    offsetRef.current = nextOffset;
    setScale(clampedScale);
    setOffset(nextOffset);
  }, []);

  const resetToFit = useCallback(() => {
    setScaleAndOffset(fitScaleRef.current, {x: 0, y: 0});
  }, [setScaleAndOffset]);

  const zoomCentered = useCallback(
    (factor) => {
      const oldScale = scaleRef.current;
      const newScale = clamp(oldScale * factor, MIN_SCALE, MAX_SCALE);
      if (newScale === oldScale) {
        return;
      }
      const ratio = newScale / oldScale;
      const oldOffset = offsetRef.current;
      setScaleAndOffset(newScale, {
        x: oldOffset.x * ratio,
        y: oldOffset.y * ratio,
      });
    },
    [setScaleAndOffset],
  );

  // Measure modal SVG intrinsic size, normalize dimensions, and compute initial fit scale.
  useEffect(() => {
    const stageEl = stageContentRef.current;
    const viewportEl = viewportRef.current;
    if (!stageEl || !viewportEl) {
      return undefined;
    }

    const measureAndFit = (forceReset) => {
      const svg = stageEl.querySelector('svg');
      if (!svg) {
        return;
      }

      const viewBox = svg.viewBox?.baseVal;
      let naturalWidth = viewBox && viewBox.width > 0 ? viewBox.width : 0;
      let naturalHeight = viewBox && viewBox.height > 0 ? viewBox.height : 0;

      if (!naturalWidth || !naturalHeight) {
        const rect = svg.getBoundingClientRect();
        naturalWidth = rect.width;
        naturalHeight = rect.height;
      }

      if (!naturalWidth || !naturalHeight) {
        return;
      }

      svg.style.width = `${naturalWidth}px`;
      svg.style.height = `${naturalHeight}px`;
      svg.style.maxWidth = 'none';
      svg.style.maxHeight = 'none';

      const viewportRect = viewportEl.getBoundingClientRect();
      const availableWidth = Math.max(viewportRect.width - VIEWPORT_PADDING, 120);
      const availableHeight = Math.max(viewportRect.height - VIEWPORT_PADDING, 120);
      const rawFit = Math.min(
        availableWidth / naturalWidth,
        availableHeight / naturalHeight,
      );
      const nextFit = clamp(rawFit, INITIAL_FIT_MIN, INITIAL_FIT_MAX);
      fitScaleRef.current = nextFit;

      const isNewSvg = svg !== activeSvgRef.current;
      if (forceReset || isNewSvg) {
        activeSvgRef.current = svg;
        setScaleAndOffset(nextFit, {x: 0, y: 0});
      }
    };

    measureAndFit(true);
    const rafId = window.requestAnimationFrame(() => measureAndFit(false));
    const observer = new MutationObserver(() => measureAndFit(false));
    observer.observe(stageEl, {childList: true, subtree: true});

    const handleResize = () => measureAndFit(false);
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [setScaleAndOffset]);

  // Attach non-passive wheel listener to zoom smoothly toward the cursor position.
  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) {
      return undefined;
    }

    const handleWheel = (event) => {
      if (event.deltaY === 0) {
        return;
      }
      event.preventDefault();

      const oldScale = scaleRef.current;
      const factor = event.deltaY < 0 ? WHEEL_ZOOM_FACTOR : 1 / WHEEL_ZOOM_FACTOR;
      const newScale = clamp(oldScale * factor, MIN_SCALE, MAX_SCALE);
      if (newScale === oldScale) {
        return;
      }

      const rect = viewportEl.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const ratio = newScale / oldScale;
      const oldOffset = offsetRef.current;

      setScaleAndOffset(newScale, {
        x: dx - (dx - oldOffset.x) * ratio,
        y: dy - (dy - oldOffset.y) * ratio,
      });
    };

    viewportEl.addEventListener('wheel', handleWheel, {passive: false});
    return () => {
      viewportEl.removeEventListener('wheel', handleWheel);
    };
  }, [setScaleAndOffset]);

  // Focus management, body scroll lock, and keyboard shortcuts.
  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomCentered(ZOOM_FACTOR);
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        zoomCentered(1 / ZOOM_FACTOR);
      } else if (event.key === '0') {
        event.preventDefault();
        resetToFit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [onClose, resetToFit, zoomCentered]);

  const handlePointerDown = useCallback((event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffsetX: offsetRef.current.x,
      startOffsetY: offsetRef.current.y,
    };
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) {
      return;
    }
    const nextOffset = {
      x: drag.startOffsetX + (event.clientX - drag.startX),
      y: drag.startOffsetY + (event.clientY - drag.startY),
    };
    offsetRef.current = nextOffset;
    setOffset(nextOffset);
  }, []);

  const endDrag = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) {
      return;
    }
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    drag.active = false;
    drag.pointerId = null;
    setIsDragging(false);
  }, []);

  const handleDoubleClick = useCallback(() => {
    const fit = fitScaleRef.current;
    if (Math.abs(scaleRef.current - fit) < 0.05) {
      setScaleAndOffset(Math.max(fit * 1.75, 1.5), {x: 0, y: 0});
    } else {
      setScaleAndOffset(fit, {x: 0, y: 0});
    }
  }, [setScaleAndOffset]);

  const handleBackdropPointerDown = useCallback((event) => {
    backdropPointerDownRef.current = event.target === event.currentTarget;
  }, []);

  const handleBackdropClick = useCallback(
    (event) => {
      const startedOnBackdrop = backdropPointerDownRef.current;
      backdropPointerDownRef.current = false;
      if (startedOnBackdrop && event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  return createPortal(
    <div
      className={styles.backdrop}
      onPointerDown={handleBackdropPointerDown}
      onClick={handleBackdropClick}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={labelDialog}>
        <div className={styles.toolbar}>
          <span className={styles.hint}>{labelHint}</span>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={() => zoomCentered(1 / ZOOM_FACTOR)}
              disabled={scale <= MIN_SCALE}
              aria-label={labelZoomOut}
              title={labelZoomOut}>
              &minus;
            </button>
            <span className={styles.zoomReadout} aria-live="polite">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={() => zoomCentered(ZOOM_FACTOR)}
              disabled={scale >= MAX_SCALE}
              aria-label={labelZoomIn}
              title={labelZoomIn}>
              +
            </button>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={() => setScaleAndOffset(1, {x: 0, y: 0})}
              aria-label={labelZoomActual}
              title={labelZoomActual}>
              {labelZoomActual}
            </button>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={resetToFit}
              aria-label={labelZoomReset}
              title={labelZoomReset}>
              {labelZoomReset}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              className={`${styles.toolBtn} ${styles.closeBtn}`}
              onClick={onClose}
              aria-label={labelClose}
              title={labelClose}>
              &times;
            </button>
          </div>
        </div>
        <div
          ref={viewportRef}
          className={`${styles.viewport} ${isDragging ? styles.viewportDragging : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={handleDoubleClick}>
          <div
            className={`${styles.canvas} ${isDragging ? styles.canvasDragging : ''}`}
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            }}>
            <div ref={stageContentRef} className={styles.modalDiagram}>
              <OriginalMermaid {...mermaidProps} />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function MermaidWrapper(props) {
  const isBrowser = useIsBrowser();
  const [isOpen, setIsOpen] = useState(false);

  const labelExpand = translate({
    id: 'theme.Mermaid.expandLabel',
    message: 'Zoom',
    description: 'Visible label on the Mermaid diagram expand button',
  });
  const labelExpandAria = translate({
    id: 'theme.Mermaid.expandAriaLabel',
    message: 'Expand diagram',
    description: 'Accessible label for the Mermaid diagram expand button',
  });

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleStageClick = useCallback(
    (event) => {
      const selectedText = window.getSelection?.()?.toString().trim();
      if (selectedText) {
        return;
      }
      if (event.target instanceof Element && event.target.closest('a, button')) {
        return;
      }
      openModal();
    },
    [openModal],
  );

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.expandButton}
        onClick={openModal}
        aria-label={labelExpandAria}
        title={labelExpandAria}>
        <ExpandIcon />
        <span>{labelExpand}</span>
      </button>
      <div className={styles.diagramStage} onClick={handleStageClick}>
        <OriginalMermaid {...props} />
      </div>
      {isBrowser && isOpen ? (
        <MermaidLightboxModal mermaidProps={props} onClose={closeModal} />
      ) : null}
    </div>
  );
}
