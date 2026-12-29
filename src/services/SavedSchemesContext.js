import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

export const SAVED_SCHEMES_KEY = 'kisora.savedSchemes';

export function dedupeSchemeIds(ids) {
  if (!Array.isArray(ids)) {
    return [];
  }
  const seen = new Set();
  const result = [];
  for (const id of ids) {
    if (typeof id === 'string' && id.trim() && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

const SavedSchemesContext = createContext({
  savedIds: [],
  isLoaded: false,
  isSaved: () => false,
  saveScheme: () => ({ saved: false }),
  removeScheme: () => {},
  toggleSaved: () => {},
  clearSaved: () => {},
  restoreSaved: async () => [],
});

export function SavedSchemesProvider({ children }) {
  const [savedIds, setSavedIds] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const restoreSaved = useCallback(async () => {
    const stored = await getItem(SAVED_SCHEMES_KEY, []);
    const unique = dedupeSchemeIds(stored);
    setSavedIds(unique);
    // Clean up persisted storage if duplicates or invalid entries were found
    if (Array.isArray(stored) && unique.length !== stored.length) {
      await setItem(SAVED_SCHEMES_KEY, unique);
    }
    setIsLoaded(true);
    return unique;
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await getItem(SAVED_SCHEMES_KEY, []);
      const unique = dedupeSchemeIds(stored);
      if (mounted) {
        setSavedIds(unique);
        if (Array.isArray(stored) && unique.length !== stored.length) {
          await setItem(SAVED_SCHEMES_KEY, unique);
        }
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (nextIds) => {
    setItem(SAVED_SCHEMES_KEY, nextIds);
  };

  const saveScheme = useCallback(
    (schemeId) => {
      if (typeof schemeId !== 'string' || !schemeId.trim()) {
        return { saved: false, reason: 'invalid' };
      }
      if (savedIds.includes(schemeId)) {
        return { saved: false, reason: 'duplicate' };
      }
      setSavedIds((prev) => {
        if (prev.includes(schemeId)) {
          return prev;
        }
        const next = dedupeSchemeIds([schemeId, ...prev]);
        persist(next);
        return next;
      });
      return { saved: true };
    },
    [savedIds]
  );

  const removeScheme = useCallback((schemeId) => {
    setSavedIds((prev) => {
      if (!prev.includes(schemeId)) {
        return prev;
      }
      const next = prev.filter((id) => id !== schemeId);
      persist(next);
      return next;
    });
  }, []);

  const toggleSaved = useCallback((schemeId) => {
    if (typeof schemeId !== 'string' || !schemeId.trim()) {
      return;
    }
    setSavedIds((prev) => {
      const exists = prev.includes(schemeId);
      const next = exists
        ? prev.filter((id) => id !== schemeId)
        : dedupeSchemeIds([schemeId, ...prev]);
      persist(next);
      return next;
    });
  }, []);

  const clearSaved = useCallback(async () => {
    setSavedIds([]);
    return setItem(SAVED_SCHEMES_KEY, []);
  }, []);

  const isSaved = useCallback(
    (schemeId) => savedIds.includes(schemeId),
    [savedIds]
  );

  const value = useMemo(
    () => ({
      savedIds,
      isLoaded,
      isSaved,
      saveScheme,
      removeScheme,
      toggleSaved,
      clearSaved,
      restoreSaved,
    }),
    [savedIds, isLoaded, isSaved, saveScheme, removeScheme, toggleSaved, clearSaved, restoreSaved]
  );

  return (
    <SavedSchemesContext.Provider value={value}>
      {children}
    </SavedSchemesContext.Provider>
  );
}

export function useSavedSchemes() {
  return useContext(SavedSchemesContext);
}
