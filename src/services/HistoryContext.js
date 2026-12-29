import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

export const HISTORY_STORAGE_KEY = 'kisora.activityHistory';
const MAX_HISTORY_ITEMS = 60;
const DEDUPE_WINDOW_MS = 60 * 1000;

export const HISTORY_TYPES = {
  VIEW_SCHEME: 'view_scheme',
  ELIGIBILITY_CHECK: 'eligibility_check',
  COMPARE: 'compare',
  GUIDE_PROGRESS: 'guide_progress',
};

const HistoryContext = createContext({
  history: [],
  isLoaded: false,
  recordViewScheme: () => {},
  recordEligibilityCheck: () => {},
  recordComparison: () => {},
  recordGuideProgress: () => {},
  removeHistoryItem: () => {},
  clearHistory: () => {},
  restoreHistory: async () => [],
});

function createEntry(type, payload = {}) {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    schemeId: payload.schemeId || null,
    schemeIds: Array.isArray(payload.schemeIds) ? payload.schemeIds : [],
    meta: payload.meta || {},
    timestamp: new Date().toISOString(),
  };
}

function isSameRecentAction(prevEntry, nextType, payload) {
  if (!prevEntry || prevEntry.type !== nextType) {
    return false;
  }
  const age = Date.now() - new Date(prevEntry.timestamp).getTime();
  if (Number.isNaN(age) || age > DEDUPE_WINDOW_MS) {
    return false;
  }
  if (nextType === HISTORY_TYPES.COMPARE) {
    const a = (prevEntry.schemeIds || []).join(',');
    const b = (payload.schemeIds || []).join(',');
    return a === b;
  }
  return prevEntry.schemeId === (payload.schemeId || null);
}

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const restoreHistory = useCallback(async () => {
    const stored = await getItem(HISTORY_STORAGE_KEY, []);
    const valid = Array.isArray(stored)
      ? stored.filter((item) => item && item.id && item.type && item.timestamp)
      : [];
    setHistory(valid.slice(0, MAX_HISTORY_ITEMS));
    setIsLoaded(true);
    return valid;
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await getItem(HISTORY_STORAGE_KEY, []);
      const valid = Array.isArray(stored)
        ? stored.filter((item) => item && item.id && item.type && item.timestamp)
        : [];
      if (mounted) {
        setHistory(valid.slice(0, MAX_HISTORY_ITEMS));
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (next) => {
    setItem(HISTORY_STORAGE_KEY, next);
  };

  const pushEntry = useCallback((type, payload = {}) => {
    setHistory((prev) => {
      const entry = createEntry(type, payload);
      let next;
      if (isSameRecentAction(prev[0], type, payload)) {
        next = [{ ...prev[0], meta: entry.meta, timestamp: entry.timestamp }, ...prev.slice(1)];
      } else {
        next = [entry, ...prev].slice(0, MAX_HISTORY_ITEMS);
      }
      persist(next);
      return next;
    });
  }, []);

  const recordViewScheme = useCallback(
    (schemeId) => {
      if (!schemeId) {
        return;
      }
      pushEntry(HISTORY_TYPES.VIEW_SCHEME, { schemeId });
    },
    [pushEntry]
  );

  const recordEligibilityCheck = useCallback(
    (schemeId, status) => {
      if (!schemeId) {
        return;
      }
      pushEntry(HISTORY_TYPES.ELIGIBILITY_CHECK, {
        schemeId,
        meta: { status: status || 'needs_info' },
      });
    },
    [pushEntry]
  );

  const recordComparison = useCallback(
    (schemeIds) => {
      if (!Array.isArray(schemeIds) || schemeIds.length < 2) {
        return;
      }
      pushEntry(HISTORY_TYPES.COMPARE, {
        schemeIds: [...schemeIds],
        meta: { count: schemeIds.length },
      });
    },
    [pushEntry]
  );

  const recordGuideProgress = useCallback(
    (schemeId, percentage) => {
      if (!schemeId) {
        return;
      }
      pushEntry(HISTORY_TYPES.GUIDE_PROGRESS, {
        schemeId,
        meta: { percentage: typeof percentage === 'number' ? percentage : 0 },
      });
    },
    [pushEntry]
  );

  const removeHistoryItem = useCallback((entryId) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== entryId);
      persist(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(async () => {
    setHistory([]);
    return setItem(HISTORY_STORAGE_KEY, []);
  }, []);

  const value = useMemo(
    () => ({
      history,
      isLoaded,
      recordViewScheme,
      recordEligibilityCheck,
      recordComparison,
      recordGuideProgress,
      removeHistoryItem,
      clearHistory,
      restoreHistory,
    }),
    [
      history,
      isLoaded,
      recordViewScheme,
      recordEligibilityCheck,
      recordComparison,
      recordGuideProgress,
      removeHistoryItem,
      clearHistory,
      restoreHistory,
    ]
  );

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

export function useHistory() {
  return useContext(HistoryContext);
}
