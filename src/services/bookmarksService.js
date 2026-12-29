import { getItemSafe, setItemSafe } from './storageService.js';

export const BOOKMARKS_STORAGE_KEY = 'kisora.savedSchemes';

export function normalizeBookmarkIds(ids) {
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

export async function loadBookmarks() {
  const res = await getItemSafe(BOOKMARKS_STORAGE_KEY, []);
  const ids = normalizeBookmarkIds(res.data);
  if (res.ok && Array.isArray(res.data) && ids.length !== res.data.length) {
    await setItemSafe(BOOKMARKS_STORAGE_KEY, ids);
  }
  return { ok: res.ok, data: ids, error: res.error };
}

export async function addBookmark(currentIds, schemeId) {
  if (typeof schemeId !== 'string' || !schemeId.trim()) {
    return { ok: false, data: normalizeBookmarkIds(currentIds), reason: 'invalid' };
  }
  const safeCurrent = normalizeBookmarkIds(currentIds);
  if (safeCurrent.includes(schemeId)) {
    return { ok: true, data: safeCurrent, reason: 'duplicate' };
  }
  const next = [schemeId, ...safeCurrent];
  const saved = await setItemSafe(BOOKMARKS_STORAGE_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function removeBookmark(currentIds, schemeId) {
  const safeCurrent = normalizeBookmarkIds(currentIds);
  const next = safeCurrent.filter((id) => id !== schemeId);
  const saved = await setItemSafe(BOOKMARKS_STORAGE_KEY, next);
  return { ok: saved.ok, data: saved.ok ? next : safeCurrent, error: saved.error };
}

export async function clearBookmarks() {
  const saved = await setItemSafe(BOOKMARKS_STORAGE_KEY, []);
  return { ok: saved.ok, data: [], error: saved.error };
}
