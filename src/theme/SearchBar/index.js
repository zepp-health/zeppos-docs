import React, { useEffect } from 'react';
import SearchBar from '@theme-original/SearchBar';

const SEARCH_CONTAINER_SELECTOR = '.navbar__search';
const SEARCH_INPUT_SELECTOR = '.navbar__search-input';
const SEE_ALL_LINK_SELECTOR = '.navbar__search a[href*="search/?"]';
const SUGGESTION_SELECTOR = '.navbar__search [role="option"]';
const MAX_SEARCH_TERM_LENGTH = 100;
const DEDUP_WINDOW_MS = 500;

let subscriberCount = 0;
let lastReportedTerm = '';
let lastReportedAt = 0;
const pendingTimers = new Set();

function reportSearch(raw) {
  if (typeof window.gtag !== 'function') {
    return;
  }
  const trimmed = (typeof raw === 'string' ? raw : '').trim();
  if (!trimmed || trimmed.includes('@')) {
    return;
  }
  const term = trimmed.slice(0, MAX_SEARCH_TERM_LENGTH);
  const now = Date.now();
  if (term === lastReportedTerm && now - lastReportedAt < DEDUP_WINDOW_MS) {
    return;
  }
  lastReportedTerm = term;
  lastReportedAt = now;
  window.gtag('event', 'site_search', { search_term: term });
}

function handleKeyDown(event) {
  if (
    event.key !== 'Enter' ||
    event.isComposing ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.repeat
  ) {
    return;
  }
  const target = event.target;
  if (!target || typeof target.matches !== 'function' || !target.matches(SEARCH_INPUT_SELECTOR)) {
    return;
  }
  const value = target.value;
  const timer = window.setTimeout(() => {
    pendingTimers.delete(timer);
    if (event.defaultPrevented) {
      reportSearch(value);
    }
  }, 0);
  pendingTimers.add(timer);
}

function handleClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== 'function') {
    return;
  }
  const seeAllLink = target.closest(SEE_ALL_LINK_SELECTOR);
  if (seeAllLink) {
    const container = seeAllLink.closest(SEARCH_CONTAINER_SELECTOR);
    const input = container ? container.querySelector(SEARCH_INPUT_SELECTOR) : null;
    let query = '';
    try {
      query = new URL(seeAllLink.href, window.location.href).searchParams.get('q') || '';
    } catch {
      query = '';
    }
    reportSearch(query || (input ? input.value : ''));
    return;
  }
  const suggestion = target.closest(SUGGESTION_SELECTOR);
  if (suggestion) {
    const container = suggestion.closest(SEARCH_CONTAINER_SELECTOR);
    const input = container ? container.querySelector(SEARCH_INPUT_SELECTOR) : null;
    if (input) {
      reportSearch(input.value);
    }
  }
}

export default function SearchBarWrapper(props) {
  useEffect(() => {
    if (subscriberCount === 0) {
      document.addEventListener('keydown', handleKeyDown, true);
      document.addEventListener('click', handleClick, true);
    }
    subscriberCount += 1;
    return () => {
      subscriberCount -= 1;
      if (subscriberCount === 0) {
        document.removeEventListener('keydown', handleKeyDown, true);
        document.removeEventListener('click', handleClick, true);
        pendingTimers.forEach((timer) => window.clearTimeout(timer));
        pendingTimers.clear();
        lastReportedTerm = '';
        lastReportedAt = 0;
      }
    };
  }, []);

  return <SearchBar {...props} />;
}
