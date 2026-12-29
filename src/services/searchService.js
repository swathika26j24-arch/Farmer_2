import { SCHEMES } from '../data/schemes.js';

export function normalizeQuery(query) {
  if (typeof query !== 'string') {
    return '';
  }
  return query.trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
}

function buildSchemeHaystack(scheme) {
  if (!scheme || typeof scheme !== 'object') {
    return '';
  }
  const fields = [
    scheme.title,
    scheme.titleTa,
    scheme.summary,
    scheme.summaryTa,
    scheme.badge,
    scheme.badgeTa,
    scheme.category,
    scheme.state,
    scheme.stateTa,
    scheme.stateCode,
    scheme.benefitType,
    scheme.governmentLevel,
  ];
  return fields
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ');
}

export function searchSchemes(query = '', schemes = SCHEMES) {
  const list = Array.isArray(schemes) ? schemes : [];
  const normalized = normalizeQuery(query);
  if (!normalized) {
    return list;
  }
  try {
    return list.filter((scheme) => buildSchemeHaystack(scheme).includes(normalized));
  } catch {
    return [];
  }
}

export function searchFaqs(faqs = [], query = '', translate = (k) => k) {
  const list = Array.isArray(faqs) ? faqs : [];
  const normalized = normalizeQuery(query);
  if (!normalized) {
    return list;
  }
  try {
    return list.filter((faq) => {
      const q = String(translate(faq?.qKey) || '').toLowerCase();
      const a = String(translate(faq?.aKey) || '').toLowerCase();
      return q.includes(normalized) || a.includes(normalized);
    });
  } catch {
    return [];
  }
}
