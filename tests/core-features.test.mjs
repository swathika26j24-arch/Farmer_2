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
import { createReminderRecordStore } from '../src/services/reminderRecordStore.js';
import { filterActiveReminderRecords } from '../src/services/reminderRecordUtils.js';
import { getReminderSchemeId } from '../src/services/notificationNavigation.js';
import { isApprovedOfficialUrl } from '../src/services/officialLinkService.js';
import { OFFICIAL_RESOURCES } from '../src/data/helpContent.js';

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

test('reminder records update only after persistence succeeds', async () => {
  const changes = [];
  const store = createReminderRecordStore({
    persist: async () => false,
    onChange: (records) => changes.push(records),
  });
  store.hydrate([{ id: 'existing' }]);

  const result = await store.update((records) => [...records, { id: 'new' }]);

  assert.equal(result.ok, false);
  assert.deepEqual(store.records, [{ id: 'existing' }]);
  assert.deepEqual(changes.at(-1), [{ id: 'existing' }]);
});

test('queued reminder updates each use the latest persisted records', async () => {
  const persisted = [];
  const store = createReminderRecordStore({
    persist: async (records) => {
      persisted.push(records);
      await new Promise((resolve) => setTimeout(resolve, 1));
      return true;
    },
    onChange: () => {},
  });
  store.hydrate([]);

  await Promise.all([
    store.update((records) => [...records, { id: 'first' }]),
    store.update((records) => [...records, { id: 'second' }]),
  ]);

  assert.deepEqual(store.records, [{ id: 'first' }, { id: 'second' }]);
  assert.deepEqual(persisted.at(-1), store.records);
});

test('reminder updates wait for stored records to hydrate', async () => {
  const store = createReminderRecordStore({
    persist: async () => true,
    onChange: () => {},
  });
  const update = store.update((records) => [...records, { id: 'new' }]);

  await Promise.resolve();
  assert.deepEqual(store.records, []);

  store.hydrate([{ id: 'existing' }]);
  await update;

  assert.deepEqual(store.records, [{ id: 'existing' }, { id: 'new' }]);
});

test('reminder hydration drops expired, malformed, and OS-missing records', () => {
  const now = Date.parse('2026-12-29T10:00:00.000Z');
  const records = [
    { id: 'active', notificationId: 'native-active', scheduledFor: '2026-12-29T11:00:00.000Z' },
    { id: 'expired', notificationId: 'native-expired', scheduledFor: '2026-12-29T09:00:00.000Z' },
    { id: 'invalid-date', notificationId: 'native-invalid', scheduledFor: 'not-a-date' },
    { id: 'missing-native', notificationId: 'native-gone', scheduledFor: '2026-12-29T11:00:00.000Z' },
  ];

  assert.deepEqual(
    filterActiveReminderRecords(records, now, new Set(['native-active'])).map(({ id }) => id),
    ['active']
  );
});

test('notification responses only resolve known bundled schemes', () => {
  const schemes = [{ id: 'pm-kisan' }];
  const response = (schemeId) => ({
    notification: { request: { content: { data: { schemeId } } } },
  });

  assert.equal(getReminderSchemeId(response('pm-kisan'), schemes), 'pm-kisan');
  assert.equal(getReminderSchemeId(response('unknown'), schemes), null);
  assert.equal(getReminderSchemeId({}, schemes), null);
});

test('eligibility accepts partial documents for the bundled PMFBY sample rule', () => {
  const result = evaluateSchemeEligibility('pmfby', {
    growingSeasonalCrop: 'yes',
    hasCultivableLand: 'yes',
    hasBasicDocs: 'partial',
  });

  assert.equal(result.status, 'possible_match');
  assert.ok(result.metReasons.includes('checker.reasons.docsPartialMet'));
  assert.equal(result.score.missing, 0);
});

test('eligibility reports unmet rules separately from unanswered questions', () => {
  const result = evaluateSchemeEligibility('pm-kisan', {
    applicantRole: 'tenant_cultivator',
    hasCultivableLand: 'no',
  });

  assert.equal(result.status, 'unlikely_match');
  assert.equal(result.notMetReasons.length, 2);
  assert.deepEqual(result.missingInfo.map(({ field }) => field), ['hasBasicDocs']);
  assert.deepEqual(result.score, { met: 0, notMet: 2, missing: 1, total: 3 });
});

test('only allowlisted HTTPS government links can be opened', () => {
  assert.ok(SCHEMES.every((scheme) => isApprovedOfficialUrl(scheme.officialUrl)));
  assert.ok(OFFICIAL_RESOURCES.every((resource) => isApprovedOfficialUrl(resource.url)));
  assert.equal(isApprovedOfficialUrl('http://pmkisan.gov.in'), false);
  assert.equal(isApprovedOfficialUrl('https://pmkisan.gov.in.attacker.example'), false);
  assert.equal(isApprovedOfficialUrl('javascript:alert(1)'), false);
  assert.equal(isApprovedOfficialUrl('https://user@pmkisan.gov.in'), false);
});

