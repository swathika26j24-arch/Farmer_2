import AsyncStorage from '@react-native-async-storage/async-storage';

export function createServiceError(code, message, cause = null) {
  return {
    code,
    message,
    cause: cause ? String(cause?.message || cause) : null,
  };
}

export async function getItemSafe(key, fallback = null) {
  if (typeof key !== 'string' || !key.trim()) {
    return {
      ok: false,
      data: fallback,
      error: createServiceError('INVALID_KEY', 'Storage key must be a non-empty string.'),
    };
  }
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) {
      return { ok: true, data: fallback, error: null };
    }
    return { ok: true, data: JSON.parse(raw), error: null };
  } catch (error) {
    return {
      ok: false,
      data: fallback,
      error: createServiceError('STORAGE_READ_ERROR', `Failed to read key "${key}".`, error),
    };
  }
}

export async function setItemSafe(key, value) {
  if (typeof key !== 'string' || !key.trim()) {
    return {
      ok: false,
      error: createServiceError('INVALID_KEY', 'Storage key must be a non-empty string.'),
    };
  }
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) {
      return {
        ok: false,
        error: createServiceError('SERIALIZE_ERROR', `Value for "${key}" is not JSON-serializable.`),
      };
    }
    await AsyncStorage.setItem(key, serialized);
    return { ok: true, error: null };
  } catch (error) {
    return {
      ok: false,
      error: createServiceError('STORAGE_WRITE_ERROR', `Failed to write key "${key}".`, error),
    };
  }
}

export async function removeItemSafe(key) {
  if (typeof key !== 'string' || !key.trim()) {
    return {
      ok: false,
      error: createServiceError('INVALID_KEY', 'Storage key must be a non-empty string.'),
    };
  }
  try {
    await AsyncStorage.removeItem(key);
    return { ok: true, error: null };
  } catch (error) {
    return {
      ok: false,
      error: createServiceError('STORAGE_REMOVE_ERROR', `Failed to remove key "${key}".`, error),
    };
  }
}

export async function clearKeysSafe(keys = []) {
  if (!Array.isArray(keys) || keys.length === 0) {
    return { ok: true, error: null };
  }
  const validKeys = keys.filter((k) => typeof k === 'string' && k.trim());
  try {
    await AsyncStorage.multiRemove(validKeys);
    return { ok: true, error: null };
  } catch (error) {
    return {
      ok: false,
      error: createServiceError('STORAGE_MULTI_REMOVE_ERROR', 'Failed to clear selected keys.', error),
    };
  }
}

// Backward-compatible simple helpers
export async function getItem(key, fallback = null) {
  const result = await getItemSafe(key, fallback);
  if (!result.ok && result.error) {
    console.warn(`storageService.getItem(${key}):`, result.error.message);
  }
  return result.data;
}

export async function setItem(key, value) {
  const result = await setItemSafe(key, value);
  if (!result.ok && result.error) {
    console.warn(`storageService.setItem(${key}):`, result.error.message);
  }
  return result.ok;
}

export async function removeItem(key) {
  const result = await removeItemSafe(key);
  if (!result.ok && result.error) {
    console.warn(`storageService.removeItem(${key}):`, result.error.message);
  }
  return result.ok;
}
