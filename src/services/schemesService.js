import {
  SCHEMES,
  SCHEMES_DATASET_META,
  SCHEME_CATEGORIES,
  getCategoryCount,
  getSchemeById,
  getSchemeList,
  getSchemeText,
} from '../data/schemes.js';

export function getDatasetMeta() {
  return { ...SCHEMES_DATASET_META };
}

export function getAllSchemes() {
  try {
    return Array.isArray(SCHEMES) ? [...SCHEMES] : [];
  } catch {
    return [];
  }
}

export function getCategories() {
  try {
    return Array.isArray(SCHEME_CATEGORIES) ? [...SCHEME_CATEGORIES] : [];
  } catch {
    return [];
  }
}

export function getScheme(schemeId) {
  if (typeof schemeId !== 'string' || !schemeId.trim()) {
    return null;
  }
  try {
    return getSchemeById(schemeId.trim());
  } catch {
    return null;
  }
}

export function getSchemeCountByCategory(categoryId) {
  if (typeof categoryId !== 'string' || !categoryId.trim()) {
    return 0;
  }
  try {
    return getCategoryCount(categoryId);
  } catch {
    return 0;
  }
}

export function getLocalizedField(scheme, field, language = 'en') {
  if (!scheme || typeof field !== 'string') {
    return '';
  }
  return getSchemeText(scheme, field, language);
}

export function getLocalizedList(scheme, field, language = 'en') {
  if (!scheme || typeof field !== 'string') {
    return [];
  }
  return getSchemeList(scheme, field, language);
}
