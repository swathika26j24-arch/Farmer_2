import en from '../translations/en.js';
import ta from '../translations/ta.js';
import { getItemSafe, setItemSafe } from './storageService.js';

export const LANGUAGE_KEY = 'kisora.language';

const DICTIONARIES = {
  en,
  ta,
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
];

export function isSupportedLanguage(code) {
  return typeof code === 'string' && Object.prototype.hasOwnProperty.call(DICTIONARIES, code);
}

export function getDictionary(language = 'en') {
  return isSupportedLanguage(language) ? DICTIONARIES[language] : DICTIONARIES.en;
}

export function resolveTranslationKey(dictionary, key) {
  if (!dictionary || typeof key !== 'string' || !key) {
    return undefined;
  }
  return key.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, dictionary);
}

export function interpolateText(template, params) {
  if (!params || typeof template !== 'string') {
    return template;
  }
  return Object.entries(params).reduce(
    (result, [paramKey, paramValue]) =>
      result.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue)),
    template
  );
}

export function translate(language, key, params) {
  try {
    const active = getDictionary(language);
    const raw =
      resolveTranslationKey(active, key) ??
      resolveTranslationKey(DICTIONARIES.en, key) ??
      key;
    return interpolateText(raw, params);
  } catch {
    return String(key || '');
  }
}

export async function loadLanguagePreference(fallback = 'en') {
  const res = await getItemSafe(LANGUAGE_KEY, fallback);
  const code = isSupportedLanguage(res.data) ? res.data : fallback;
  return { ok: res.ok, data: code, error: res.error };
}

export async function saveLanguagePreference(language) {
  if (!isSupportedLanguage(language)) {
    return { ok: false, error: { code: 'UNSUPPORTED_LANGUAGE', message: `Unsupported language: ${language}` } };
  }
  return setItemSafe(LANGUAGE_KEY, language);
}
