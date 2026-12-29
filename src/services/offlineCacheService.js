import { SCHEMES, SCHEMES_DATASET_META } from '../data/schemes.js';
import { getItemSafe, removeItemSafe, setItemSafe } from './storageService.js';

export const SCHEMES_CACHE_KEY = 'kisora.schemesCache';

export const DATA_ORIGIN = {
  SAMPLE: 'sample',
  CACHED: 'cached',
  VERIFIED: 'verified',
};

export function getSchemeDataOrigin(scheme, fromCache = false) {
  if (!scheme) {
    return DATA_ORIGIN.SAMPLE;
  }
  if (scheme.isSampleData === false && scheme.verificationDate) {
    return DATA_ORIGIN.VERIFIED;
  }
  if (scheme.isSampleData === true) {
    return DATA_ORIGIN.SAMPLE;
  }
  return fromCache ? DATA_ORIGIN.CACHED : DATA_ORIGIN.SAMPLE;
}

export async function saveSchemesSnapshot(schemes = SCHEMES) {
  const snapshot = {
    schemes: Array.isArray(schemes) ? schemes : SCHEMES,
    datasetMeta: SCHEMES_DATASET_META,
    cachedAt: new Date().toISOString(),
    source: DATA_ORIGIN.CACHED,
  };
  const saved = await setItemSafe(SCHEMES_CACHE_KEY, snapshot);
  return {
    ok: saved.ok,
    data: snapshot,
    error: saved.error || null,
  };
}

export async function loadSchemesWithOfflineFallback() {
  const cachedRes = await getItemSafe(SCHEMES_CACHE_KEY, null);
  const cached = cachedRes.data;

  if (cached && Array.isArray(cached.schemes) && cached.schemes.length > 0 && cached.cachedAt) {
    return {
      ok: true,
      schemes: cached.schemes,
      cachedAt: cached.cachedAt,
      isCached: true,
      error: null,
    };
  }

  // First launch or empty cache: persist bundled schemes locally for offline access
  const saved = await saveSchemesSnapshot(SCHEMES);
  return {
    ok: saved.ok,
    schemes: saved.data.schemes,
    cachedAt: saved.ok ? saved.data.cachedAt : null,
    isCached: saved.ok,
    error: saved.error,
  };
}

export async function clearSchemesCache() {
  return removeItemSafe(SCHEMES_CACHE_KEY);
}
