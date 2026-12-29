import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SCHEMES,
  SCHEMES_DATASET_META,
  filterSchemes,
} from '../src/data/schemes.js';
import {
  evaluateAllSchemes,
  evaluateSchemeEligibility,
} from '../src/data/eligibilityRules.js';

test('bundled scheme catalog is identified as sample data', () => {
  assert.equal(SCHEMES_DATASET_META.isSampleData, true);
  assert.ok(SCHEMES.length > 0);
  assert.ok(SCHEMES.every((scheme) => scheme.isSampleData === true));
});

test('scheme discovery searches text and applies category and saved filters', () => {
  assert.ok(filterSchemes(' PM-KISAN ').some((scheme) => scheme.id === 'pm-kisan'));
  assert.ok(filterSchemes('', 'insurance').length > 0);
  assert.ok(filterSchemes('', 'insurance').every((scheme) => scheme.category === 'insurance'));
  assert.deepEqual(
    filterSchemes('', null, { savedOnly: true, savedIds: ['pm-kisan'] }).map((scheme) => scheme.id),
    ['pm-kisan']
  );
});

test('eligibility results distinguish missing, possible, and unlikely matches', () => {
  assert.equal(evaluateSchemeEligibility('pm-kisan', {}).status, 'needs_info');
  assert.equal(
    evaluateSchemeEligibility('pm-kisan', {
      applicantRole: 'farmer_owner',
      hasCultivableLand: 'yes',
      hasBasicDocs: 'yes',
    }).status,
    'possible_match'
  );
  assert.equal(
    evaluateSchemeEligibility('pm-kisan', {
      applicantRole: 'tenant_cultivator',
      hasCultivableLand: 'yes',
      hasBasicDocs: 'yes',
    }).status,
    'unlikely_match'
  );
});

test('all-schemes eligibility returns one result per bundled scheme', () => {
  const results = evaluateAllSchemes({});
  assert.equal(results.length, SCHEMES.length);
  assert.ok(results.every(({ scheme, evaluation }) => scheme.id === evaluation.schemeId));
});

