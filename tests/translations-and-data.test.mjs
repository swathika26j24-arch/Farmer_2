import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../src/translations/en.js';
import ta from '../src/translations/ta.js';
import { SCHEMES, filterSchemes } from '../src/data/schemes.js';
import { FAQS, OFFICIAL_RESOURCES } from '../src/data/helpContent.js';

function flattenKeys(obj, prefix = '') {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenKeys(value, path));
    } else {
      result[path] = value;
    }
  }
  return result;
}

function getByPath(obj, dotPath) {
  return dotPath.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

test('English and Tamil dictionaries have exact key parity and no empty values', () => {
  const flatEn = flattenKeys(en);
  const flatTa = flattenKeys(ta);

  assert.deepEqual(
    Object.keys(flatEn).filter((key) => !(key in flatTa)),
    []
  );
  assert.deepEqual(
    Object.keys(flatTa).filter((key) => !(key in flatEn)),
    []
  );
  assert.deepEqual(
    Object.keys(flatEn).filter((key) => !String(flatEn[key]).trim()),
    []
  );
  assert.deepEqual(
    Object.keys(flatTa).filter((key) => !String(flatTa[key]).trim()),
    []
  );
});

test('all FAQs and official resources resolve valid translations and HTTPS URLs', () => {
  assert.ok(FAQS.length > 0);
  for (const faq of FAQS) {
    assert.ok(getByPath(en, faq.qKey));
    assert.ok(getByPath(en, faq.aKey));
    assert.ok(getByPath(ta, faq.qKey));
    assert.ok(getByPath(ta, faq.aKey));
  }

  assert.ok(OFFICIAL_RESOURCES.length > 0);
  for (const resource of OFFICIAL_RESOURCES) {
    assert.ok(resource.url.startsWith('https://'));
    assert.ok(getByPath(en, resource.titleKey));
    assert.ok(getByPath(ta, resource.titleKey));
  }
});

test('all scheme entries contain required fields and matching document counts', () => {
  for (const scheme of SCHEMES) {
    assert.equal(scheme.isSampleData, true);
    assert.equal(scheme.verificationDate, null);
    assert.ok(scheme.officialUrl.startsWith('https://'));
    assert.ok(Array.isArray(scheme.benefits) && scheme.benefits.length > 0);
    assert.ok(Array.isArray(scheme.eligibility) && scheme.eligibility.length > 0);
    assert.ok(Array.isArray(scheme.documents) && scheme.documents.length === scheme.documentsCount);
    assert.ok(Array.isArray(scheme.steps) && scheme.steps.length > 0);
    assert.ok(scheme.state && scheme.stateTa);
  }
});

test('multi-filter combinations handle state, benefit type, and government level', () => {
  assert.equal(filterSchemes('', null, { governmentLevel: 'central' }).length, 1);
  assert.equal(
    filterSchemes('', null, { benefitType: 'subsidy', governmentLevel: 'central_state' }).length,
    2
  );
  assert.equal(
    filterSchemes('', null, { stateCode: 'bank_network', benefitType: 'credit' }).length,
    1
  );
  assert.equal(filterSchemes('', 'income', { benefitType: 'credit' }).length, 0);
});
