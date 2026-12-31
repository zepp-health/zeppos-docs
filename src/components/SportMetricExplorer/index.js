import React, { useEffect, useMemo, useRef, useState } from 'react';
import styles from './styles.module.scss';

const GROUPS = [
  { id: 'core', zh: '通用核心', en: 'Core', count: 20 },
  { id: 'hr-training', zh: '心率与区间', en: 'HR & Zones', count: 14 },
  { id: 'running', zh: '跑步与配速', en: 'Running & Pace', count: 21 },
  { id: 'cycling-power', zh: '骑行功率', en: 'Cycling Power', count: 11 },
  { id: 'swimming', zh: '游泳', en: 'Swimming', count: 15 },
  { id: 'outdoor-env', zh: '海拔与环境', en: 'Altitude & Env', count: 25 },
  { id: 'climbing-stairs', zh: '攀岩与爬楼', en: 'Climb & Stairs', count: 20 },
  { id: 'winter-ski', zh: '滑雪与滑翔', en: 'Ski & Glide', count: 20 },
  { id: 'watersports', zh: '水上与划船', en: 'Watersports', count: 15 },
  { id: 'diving-fishing', zh: '潜水与钓鱼', en: 'Dive & Fish', count: 12 },
  { id: 'racket-golf-fitness-air', zh: '挥拍/高尔夫/跳绳/跳伞', en: 'Racket/Golf/Rope/Air', count: 30 },
];

const TOTAL_METRICS = GROUPS.reduce((sum, g) => sum + g.count, 0);

const COPY = {
  zh: {
    searchPlaceholder: '搜索键名、指标说明、适用运动或单位（如 power、滑雪、bpm、hPa）…',
    clear: '清空',
    all: '全部',
    expandAll: '全部展开',
    collapseAll: '全部收起',
    showing: (shown, total) => `显示 ${shown} / ${total} 项`,
    hint: '提示：点击任意指标键名可一键复制；支持按运动场景快速筛选。',
    copied: '已复制',
    empty: '未找到匹配的运动数据指标，请尝试其他关键词或切换分组。',
  },
  en: {
    searchPlaceholder: 'Filter by key, description, workout, or unit (e.g. power, ski, bpm, hPa)...',
    clear: 'Clear',
    all: 'All',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    showing: (shown, total) => `Showing ${shown} / ${total}`,
    hint: 'Tip: click any metric key to copy it; use category pills to filter by workout type.',
    copied: 'Copied',
    empty: 'No matching workout metrics found. Try another keyword or reset the category filter.',
  },
};

export default function SportMetricExplorer({ children, locale = 'en' }) {
  const isZh = String(locale).toLowerCase().startsWith('zh');
  const t = isZh ? COPY.zh : COPY.en;
  const containerRef = useRef(null);

  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const [openMap, setOpenMap] = useState(() => ({ core: true }));
  const [searchCollapsed, setSearchCollapsed] = useState({});
  const [groupMatches, setGroupMatches] = useState({});
  const [visibleCount, setVisibleCount] = useState(TOTAL_METRICS);

  const normalizedQuery = query.trim().toLowerCase();
  const groupCountsMap = useMemo(
    () => Object.fromEntries(GROUPS.map((g) => [g.id, g.count])),
    [],
  );

  // Convert MDX <details data-sport-group="..."> children into React-controlled accordion data
  const parsedItems = useMemo(() => {
    const items = [];
    React.Children.toArray(children).forEach((child, idx) => {
      if (typeof child === 'string' && !child.trim()) {
        return;
      }
      if (React.isValidElement(child) && child.props && child.props['data-sport-group']) {
        const gid = child.props['data-sport-group'];
        const inner = React.Children.toArray(child.props.children);
        const summaryEl = inner.find(
          (node) => React.isValidElement(node) && node.type === 'summary',
        );
        const bodyNodes = inner.filter(
          (node) => node !== summaryEl && !(typeof node === 'string' && !node.trim()),
        );
        items.push({
          kind: 'group',
          gid,
          summaryContent: summaryEl ? summaryEl.props.children : gid,
          bodyNodes,
        });
      } else {
        items.push({ kind: 'raw', key: `raw-${idx}`, node: child });
      }
    });
    return items;
  }, [children]);

  // Reset per-query collapse overrides whenever search term changes
  useEffect(() => {
    setSearchCollapsed({});
  }, [normalizedQuery]);

  // Filter table rows in place while React owns group visibility & open state
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const sections = Array.from(root.querySelectorAll('[data-sport-group]'));
    const nextMatches = {};
    let matchedTotal = 0;

    sections.forEach((section) => {
      const gid = section.getAttribute('data-sport-group') || '';
      const groupAllowed = activeGroup === 'all' || activeGroup === gid;
      const rows = Array.from(section.querySelectorAll('tbody tr'));
      let count = 0;

      rows.forEach((tr) => {
        const text = (tr.textContent || '').toLowerCase();
        const isMatch = groupAllowed && (!normalizedQuery || text.includes(normalizedQuery));
        tr.hidden = !isMatch;
        if (isMatch) {
          count += 1;
          matchedTotal += 1;
        }
      });

      nextMatches[gid] = count;
    });

    setGroupMatches(nextMatches);
    setVisibleCount(matchedTotal);
  }, [normalizedQuery, activeGroup, parsedItems]);

  // Click-to-copy metric key inside first column <code>
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    const timers = new Map();

    const fallbackCopy = (text) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = typeof document.execCommand === 'function' && document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    };

    const markCopied = (codeEl) => {
      const prevTimer = timers.get(codeEl);
      if (prevTimer) window.clearTimeout(prevTimer);
      codeEl.setAttribute('data-copied', t.copied);
      codeEl.classList.add(styles.copiedKey);
      const tid = window.setTimeout(() => {
        codeEl.removeAttribute('data-copied');
        codeEl.classList.remove(styles.copiedKey);
        timers.delete(codeEl);
      }, 1200);
      timers.set(codeEl, tid);
    };

    const copyKey = (codeEl) => {
      const key = (codeEl.textContent || '').trim();
      if (!key) return;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(key)
          .then(() => markCopied(codeEl))
          .catch(() => {
            if (fallbackCopy(key)) markCopied(codeEl);
          });
      } else if (fallbackCopy(key)) {
        markCopied(codeEl);
      }
    };

    const codeNodes = Array.from(root.querySelectorAll('tbody td:first-child code'));
    codeNodes.forEach((node) => {
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');
    });

    const handleClick = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const codeEl = target.closest('tbody td:first-child code');
      if (!codeEl || !root.contains(codeEl)) return;
      copyKey(codeEl);
    };

    const handleKeyDown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const codeEl = target.closest('tbody td:first-child code');
      if (!codeEl || !root.contains(codeEl)) return;
      event.preventDefault();
      copyKey(codeEl);
    };

    root.addEventListener('click', handleClick);
    root.addEventListener('keydown', handleKeyDown);
    return () => {
      root.removeEventListener('click', handleClick);
      root.removeEventListener('keydown', handleKeyDown);
      timers.forEach((tid) => window.clearTimeout(tid));
      timers.clear();
    };
  }, [t.copied, parsedItems]);

  const toggleGroup = (gid) => {
    if (normalizedQuery) {
      setSearchCollapsed((prev) => ({ ...prev, [gid]: !prev[gid] }));
    } else {
      setOpenMap((prev) => ({ ...prev, [gid]: !prev[gid] }));
    }
  };

  const handleSelectGroup = (gid) => {
    setActiveGroup(gid);
    if (gid !== 'all') {
      setOpenMap((prev) => ({ ...prev, [gid]: true }));
      setSearchCollapsed((prev) => ({ ...prev, [gid]: false }));
    }
  };

  const handleExpandAll = () => {
    setActiveGroup('all');
    setSearchCollapsed({});
    setOpenMap(Object.fromEntries(GROUPS.map((g) => [g.id, true])));
  };

  const handleCollapseAll = () => {
    setActiveGroup('all');
    setQuery('');
    setSearchCollapsed({});
    setOpenMap(Object.fromEntries(GROUPS.map((g) => [g.id, false])));
  };

  return (
    <div className={styles.explorer}>
      <div className={styles.toolbar}>
        <div className={styles.searchRow}>
          <div className={styles.searchWrap}>
            <input
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
            />
            {query && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => setQuery('')}
              >
                {t.clear}
              </button>
            )}
          </div>
          <span className={styles.countPill}>{t.showing(visibleCount, TOTAL_METRICS)}</span>
          <div className={styles.bulkActions}>
            <button type="button" className={styles.actionBtn} onClick={handleExpandAll}>
              {t.expandAll}
            </button>
            <button type="button" className={styles.actionBtn} onClick={handleCollapseAll}>
              {t.collapseAll}
            </button>
          </div>
        </div>

        <div className={styles.chipsRow} role="group" aria-label={isZh ? '指标分类筛选' : 'Metric categories'}>
          <button
            type="button"
            aria-pressed={activeGroup === 'all'}
            className={`${styles.chip} ${activeGroup === 'all' ? styles.chipActive : ''}`}
            onClick={() => handleSelectGroup('all')}
          >
            {t.all} ({TOTAL_METRICS})
          </button>
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={activeGroup === g.id}
              className={`${styles.chip} ${activeGroup === g.id ? styles.chipActive : ''}`}
              onClick={() => handleSelectGroup(g.id)}
            >
              {isZh ? g.zh : g.en} ({g.count})
            </button>
          ))}
        </div>

        <p className={styles.hint}>{t.hint}</p>
      </div>

      {visibleCount === 0 && (
        <div className={styles.emptyState}>{t.empty}</div>
      )}

      <div ref={containerRef} className={styles.groups}>
        {parsedItems.map((item) => {
          if (item.kind !== 'group') {
            return <React.Fragment key={item.key}>{item.node}</React.Fragment>;
          }

          const { gid, summaryContent, bodyNodes } = item;
          const groupAllowed = activeGroup === 'all' || activeGroup === gid;
          const origCount = groupCountsMap[gid] || 0;
          const matchedInGroup = groupMatches[gid] ?? origCount;
          const showGroup = groupAllowed && (normalizedQuery ? matchedInGroup > 0 : true);
          const isOpen = normalizedQuery ? !searchCollapsed[gid] : Boolean(openMap[gid]);

          return (
            <section
              key={gid}
              data-sport-group={gid}
              className={styles.groupCard}
              hidden={!showGroup}
            >
              <button
                type="button"
                className={styles.groupHeader}
                aria-expanded={isOpen}
                onClick={() => toggleGroup(gid)}
              >
                <svg
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className={styles.groupTitle}>{summaryContent}</span>
                {normalizedQuery && (
                  <span className={styles.groupMatchBadge}>
                    {matchedInGroup} / {origCount}
                  </span>
                )}
              </button>
              <div className={styles.groupBody} hidden={!isOpen}>
                {bodyNodes}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
