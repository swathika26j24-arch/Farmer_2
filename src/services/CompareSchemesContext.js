import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

export const MAX_COMPARE_SCHEMES = 4;
const COMPARE_SCHEMES_KEY = 'kisora.compareSchemes';

const CompareSchemesContext = createContext({
  compareIds: [],
  maxCount: MAX_COMPARE_SCHEMES,
  isLoaded: false,
  isInCompare: () => false,
  addToCompare: () => ({ added: false }),
  removeFromCompare: () => {},
  toggleCompare: () => ({ action: 'none' }),
  clearCompare: () => {},
});

export function CompareSchemesProvider({ children }) {
  const [compareIds, setCompareIds] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await getItem(COMPARE_SCHEMES_KEY, []);
      if (mounted && Array.isArray(stored)) {
        setCompareIds(stored.slice(0, MAX_COMPARE_SCHEMES));
      }
      if (mounted) {
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (next) => {
    setItem(COMPARE_SCHEMES_KEY, next);
  };

  const isInCompare = useCallback(
    (schemeId) => compareIds.includes(schemeId),
    [compareIds]
  );

  const addToCompare = useCallback(
    (schemeId) => {
      if (!schemeId) {
        return { added: false, reason: 'invalid' };
      }
      if (compareIds.includes(schemeId)) {
        return { added: false, reason: 'exists' };
      }
      if (compareIds.length >= MAX_COMPARE_SCHEMES) {
        return { added: false, reason: 'full' };
      }
      const next = [...compareIds, schemeId];
      setCompareIds(next);
      persist(next);
      return { added: true };
    },
    [compareIds]
  );

  const removeFromCompare = useCallback((schemeId) => {
    setCompareIds((prev) => {
      const next = prev.filter((id) => id !== schemeId);
      persist(next);
      return next;
    });
  }, []);

  const toggleCompare = useCallback(
    (schemeId) => {
      if (!schemeId) {
        return { action: 'none' };
      }
      if (compareIds.includes(schemeId)) {
        removeFromCompare(schemeId);
        return { action: 'removed' };
      }
      if (compareIds.length >= MAX_COMPARE_SCHEMES) {
        return { action: 'full' };
      }
      const next = [...compareIds, schemeId];
      setCompareIds(next);
      persist(next);
      return { action: 'added' };
    },
    [compareIds, removeFromCompare]
  );

  const clearCompare = useCallback(async () => {
    setCompareIds([]);
    return setItem(COMPARE_SCHEMES_KEY, []);
  }, []);

  const value = useMemo(
    () => ({
      compareIds,
      maxCount: MAX_COMPARE_SCHEMES,
      isLoaded,
      isInCompare,
      addToCompare,
      removeFromCompare,
      toggleCompare,
      clearCompare,
    }),
    [
      compareIds,
      isLoaded,
      isInCompare,
      addToCompare,
      removeFromCompare,
      toggleCompare,
      clearCompare,
    ]
  );

  return (
    <CompareSchemesContext.Provider value={value}>
      {children}
    </CompareSchemesContext.Provider>
  );
}

export function useCompareSchemes() {
  return useContext(CompareSchemesContext);
}
