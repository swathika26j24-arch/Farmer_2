import {
  BENEFIT_TYPE_OPTIONS,
  GOVERNMENT_LEVEL_OPTIONS,
  SCHEME_CATEGORIES,
  STATE_OPTIONS,
} from '../data/schemes.js';
import { searchSchemes } from './searchService.js';

export function createDefaultFilters() {
  return {
    query: '',
    categoryId: null,
    stateCode: null,
    benefitType: null,
    governmentLevel: null,
    savedOnly: false,
  };
}

export function getFilterOptions() {
  return {
    categories: [...SCHEME_CATEGORIES],
    states: [...STATE_OPTIONS],
    benefitTypes: [...BENEFIT_TYPE_OPTIONS],
    governmentLevels: [...GOVERNMENT_LEVEL_OPTIONS],
  };
}

export function countActiveFilters(filters = {}) {
  return (
    (filters.categoryId ? 1 : 0) +
    (filters.stateCode ? 1 : 0) +
    (filters.benefitType ? 1 : 0) +
    (filters.governmentLevel ? 1 : 0) +
    (filters.savedOnly ? 1 : 0)
  );
}

export function hasActiveFilters(filters = {}) {
  const hasQuery = typeof filters.query === 'string' && filters.query.trim().length > 0;
  return hasQuery || countActiveFilters(filters) > 0;
}

export function applySchemeFilters(schemes = [], filters = {}, savedIds = []) {
  if (!Array.isArray(schemes)) {
    return [];
  }
  try {
    const {
      query = '',
      categoryId = null,
      stateCode = null,
      benefitType = null,
      governmentLevel = null,
      savedOnly = false,
    } = filters || {};

    const savedSet = new Set(Array.isArray(savedIds) ? savedIds : []);

    const filtered = schemes.filter((scheme) => {
      if (!scheme) return false;
      if (categoryId && scheme.category !== categoryId) return false;
      if (stateCode && scheme.stateCode !== stateCode) return false;
      if (benefitType && scheme.benefitType !== benefitType) return false;
      if (governmentLevel && scheme.governmentLevel !== governmentLevel) return false;
      if (savedOnly && !savedSet.has(scheme.id)) return false;
      return true;
    });

    return searchSchemes(query, filtered);
  } catch {
    return [];
  }
}
