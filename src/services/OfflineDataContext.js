import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SCHEMES } from '../data/schemes.js';
import {
  DATA_ORIGIN,
  loadSchemesWithOfflineFallback,
  saveSchemesSnapshot,
} from './offlineCacheService';

const OfflineDataContext = createContext({
  schemes: SCHEMES,
  cachedAt: null,
  isCached: false,
  isLoaded: false,
  primaryOrigin: DATA_ORIGIN.SAMPLE,
  refreshLocalCache: async () => {},
});

export function OfflineDataProvider({ children }) {
  const [schemes, setSchemes] = useState(SCHEMES);
  const [cachedAt, setCachedAt] = useState(null);
  const [isCached, setIsCached] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const result = await loadSchemesWithOfflineFallback();
      if (mounted) {
        setSchemes(result.schemes);
        setCachedAt(result.cachedAt);
        setIsCached(result.isCached);
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const refreshLocalCache = useCallback(async () => {
    const result = await saveSchemesSnapshot(SCHEMES);
    setSchemes(result.data.schemes);
    setCachedAt(result.ok ? result.data.cachedAt : null);
    setIsCached(result.ok);
    return result;
  }, []);

  const primaryOrigin = useMemo(() => {
    const hasVerified = schemes.some(
      (s) => s && s.isSampleData === false && Boolean(s.verificationDate)
    );
    if (hasVerified) {
      return DATA_ORIGIN.VERIFIED;
    }
    return isCached ? DATA_ORIGIN.CACHED : DATA_ORIGIN.SAMPLE;
  }, [isCached, schemes]);

  const value = useMemo(
    () => ({
      schemes,
      cachedAt,
      isCached,
      isLoaded,
      primaryOrigin,
      refreshLocalCache,
    }),
    [schemes, cachedAt, isCached, isLoaded, primaryOrigin, refreshLocalCache]
  );

  return (
    <OfflineDataContext.Provider value={value}>
      {children}
    </OfflineDataContext.Provider>
  );
}

export function useOfflineData() {
  return useContext(OfflineDataContext);
}
