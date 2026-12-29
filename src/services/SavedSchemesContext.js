import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

const SAVED_SCHEMES_KEY = 'kisora.savedSchemes';

const SavedSchemesContext = createContext({
  savedIds: [],
  isLoaded: false,
  isSaved: () => false,
  toggleSaved: async () => {},
  clearSaved: async () => {},
});

export function SavedSchemesProvider({ children }) {
  const [savedIds, setSavedIds] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await getItem(SAVED_SCHEMES_KEY, []);
      if (mounted && Array.isArray(stored)) {
        setSavedIds(stored);
      }
      if (mounted) {
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const toggleSaved = useCallback(async (schemeId) => {
    if (!schemeId) {
      return;
    }
    setSavedIds((prev) => {
      const exists = prev.includes(schemeId);
      const next = exists ? prev.filter((id) => id !== schemeId) : [schemeId, ...prev];
      setItem(SAVED_SCHEMES_KEY, next);
      return next;
    });
  }, []);

  const clearSaved = useCallback(async () => {
    setSavedIds([]);
    await setItem(SAVED_SCHEMES_KEY, []);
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
      toggleSaved,
      clearSaved,
    }),
    [savedIds, isLoaded, isSaved, toggleSaved, clearSaved]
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
