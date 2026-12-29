import { getItemSafe, setItemSafe } from './storageService.js';

export const COMPARE_STORAGE_KEY = 'kisora.compareSchemes';
export const MAX_COMPARE_LIMIT = 4;

export function normalizeCompareIds(ids) {
  if (!Array.isArray(ids)) {
    return [];
  }
  const seen = new Set();
  const result = [];
  for (const id of ids) {
    if (typeof id === 'string' && id.trim() && !seen.has(id)) {
      seen.add(id);
      result.push(id);
      if (result.length >= MAX_COMPARE_LIMIT) {
        break;
      }
    }
  }
  return result;
}

export async function loadComparison() {
  const res = await getItemSafe(COMPARE_STORAGE_KEY, []);
  return { ok: res.ok, data: normalizeCompareIds(res.data), error: res.error };
}

export async function addComparisonScheme(currentIds, schemeId) {
  const safeCurrent = normalizeCompareIds(currentIds);
  if (typeof schemeId !== 'string' || !schemeId.trim()) {
    return { ok: false, data: safeCurrent, reason: 'invalid' };
  }
  if (safeCurrent.includes(schemeId)) {
    return { ok: true, data: safeCurrent, reason: 'exists' };
  }
  if (safeCurrent.length >= MAX_COMPARE_LIMIT) {
    return { ok: false, data: safeCurrent, reason: 'full' };
  }
  const next = [...safeCurrent, schemeId];
  const saved = await setItemSafe(COMPARE_STORAGE_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function removeComparisonScheme(currentIds, schemeId) {
  const safeCurrent = normalizeCompareIds(currentIds);
  const next = safeCurrent.filter((id) => id !== schemeId);
  const saved = await setItemSafe(COMPARE_STORAGE_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function clearComparison() {
  const saved = await setItemSafe(COMPARE_STORAGE_KEY, []);
  return { ok: saved.ok, data: [], error: saved.error };
}
