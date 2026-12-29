import { getItemSafe, setItemSafe } from './storageService.js';

export const ACTIVITY_HISTORY_KEY = 'kisora.activityHistory';
export const MAX_HISTORY_ENTRIES = 60;
const DEDUPE_MS = 60 * 1000;

export const ACTIVITY_TYPES = {
  VIEW_SCHEME: 'view_scheme',
  ELIGIBILITY_CHECK: 'eligibility_check',
  COMPARE: 'compare',
  GUIDE_PROGRESS: 'guide_progress',
};

export function normalizeHistoryEntries(entries) {
  if (!Array.isArray(entries)) {
    return [];
  }
  return entries
    .filter((item) => item && item.id && item.type && item.timestamp)
    .slice(0, MAX_HISTORY_ENTRIES);
}

export async function loadHistory() {
  const res = await getItemSafe(ACTIVITY_HISTORY_KEY, []);
  return { ok: res.ok, data: normalizeHistoryEntries(res.data), error: res.error };
}

export async function appendHistoryEntry(currentEntries, type, payload = {}) {
  const safeCurrent = normalizeHistoryEntries(currentEntries);
  const nowIso = new Date().toISOString();
  const entry = {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    schemeId: payload.schemeId || null,
    schemeIds: Array.isArray(payload.schemeIds) ? [...payload.schemeIds] : [],
    meta: payload.meta || {},
    timestamp: nowIso,
  };

  const prevTop = safeCurrent[0];
  let isDupe = false;
  if (prevTop && prevTop.type === type) {
    const age = Date.now() - new Date(prevTop.timestamp).getTime();
    if (!Number.isNaN(age) && age <= DEDUPE_MS) {
      isDupe =
        type === ACTIVITY_TYPES.COMPARE
          ? (prevTop.schemeIds || []).join(',') === entry.schemeIds.join(',')
          : prevTop.schemeId === entry.schemeId;
    }
  }

  const next = isDupe
    ? [{ ...prevTop, meta: entry.meta, timestamp: nowIso }, ...safeCurrent.slice(1)]
    : [entry, ...safeCurrent].slice(0, MAX_HISTORY_ENTRIES);

  const saved = await setItemSafe(ACTIVITY_HISTORY_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function deleteHistoryEntry(currentEntries, entryId) {
  const safeCurrent = normalizeHistoryEntries(currentEntries);
  const next = safeCurrent.filter((item) => item.id !== entryId);
  const saved = await setItemSafe(ACTIVITY_HISTORY_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function clearAllHistory() {
  const saved = await setItemSafe(ACTIVITY_HISTORY_KEY, []);
  return { ok: saved.ok, data: [], error: saved.error };
}
