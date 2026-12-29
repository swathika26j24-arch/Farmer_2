import { SCHEMES } from './schemes.js';

export const ELIGIBILITY_STORAGE_KEY = 'kisora.eligibilityProfile';

export const ELIGIBILITY_QUESTIONS = [
  {
    field: 'applicantRole',
    labelKey: 'checker.q.applicantRole',
    options: [
      { id: 'farmer_owner', labelKey: 'checker.opt.farmerOwner' },
      { id: 'tenant_cultivator', labelKey: 'checker.opt.tenantCultivator' },
      { id: 'group_fpo', labelKey: 'checker.opt.groupFpo' },
    ],
  },
  {
    field: 'hasCultivableLand',
    labelKey: 'checker.q.hasCultivableLand',
    options: [
      { id: 'yes', labelKey: 'checker.opt.yes' },
      { id: 'no', labelKey: 'checker.opt.no' },
    ],
  },
  {
    field: 'hasWaterSource',
    labelKey: 'checker.q.hasWaterSource',
    options: [
      { id: 'yes', labelKey: 'checker.opt.yes' },
      { id: 'no', labelKey: 'checker.opt.no' },
    ],
  },
  {
    field: 'growingSeasonalCrop',
    labelKey: 'checker.q.growingSeasonalCrop',
    options: [
      { id: 'yes', labelKey: 'checker.opt.yes' },
      { id: 'no', labelKey: 'checker.opt.no' },
    ],
  },
  {
    field: 'wantsMachinery',
    labelKey: 'checker.q.wantsMachinery',
    options: [
      { id: 'yes', labelKey: 'checker.opt.yes' },
      { id: 'no', labelKey: 'checker.opt.no' },
    ],
  },
  {
    field: 'interestedInOrganic',
    labelKey: 'checker.q.interestedInOrganic',
    options: [
      { id: 'yes', labelKey: 'checker.opt.yes' },
      { id: 'no', labelKey: 'checker.opt.no' },
    ],
  },
  {
    field: 'hasBasicDocs',
    labelKey: 'checker.q.hasBasicDocs',
    options: [
      { id: 'yes', labelKey: 'checker.opt.docsReady' },
      { id: 'partial', labelKey: 'checker.opt.docsPartial' },
      { id: 'no', labelKey: 'checker.opt.docsNo' },
    ],
  },
];

// Preliminary sample rules only — never a guarantee of government approval.
const makeRule = (id, field, check, keys) => ({
  id,
  field,
  evaluate(profile) {
    const val = profile?.[field];
    if (val === undefined || val === null || val === '') {
      return 'missing';
    }
    return check(val) ? 'met' : 'not_met';
  },
  ...keys,
});

export const SCHEME_ELIGIBILITY_RULES = {
  'pm-kisan': [
    makeRule(
      'pmk-role',
      'applicantRole',
      (v) => v === 'farmer_owner',
      {
        metKey: 'checker.reasons.pmkRoleMet',
        notMetKey: 'checker.reasons.pmkRoleGap',
        missingKey: 'checker.missing.applicantRole',
      }
    ),
    makeRule(
      'pmk-land',
      'hasCultivableLand',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.landMet',
        notMetKey: 'checker.reasons.landGap',
        missingKey: 'checker.missing.hasCultivableLand',
      }
    ),
    makeRule(
      'pmk-docs',
      'hasBasicDocs',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.docsMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
  pmfby: [
    makeRule(
      'pmfby-crop',
      'growingSeasonalCrop',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.cropMet',
        notMetKey: 'checker.reasons.cropGap',
        missingKey: 'checker.missing.growingSeasonalCrop',
      }
    ),
    makeRule(
      'pmfby-land',
      'hasCultivableLand',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.landMet',
        notMetKey: 'checker.reasons.landGap',
        missingKey: 'checker.missing.hasCultivableLand',
      }
    ),
    makeRule(
      'pmfby-docs',
      'hasBasicDocs',
      (v) => v === 'yes' || v === 'partial',
      {
        metKey: 'checker.reasons.docsPartialMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
  'pmksy-drip': [
    makeRule(
      'pmksy-land',
      'hasCultivableLand',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.landMet',
        notMetKey: 'checker.reasons.landGap',
        missingKey: 'checker.missing.hasCultivableLand',
      }
    ),
    makeRule(
      'pmksy-water',
      'hasWaterSource',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.waterMet',
        notMetKey: 'checker.reasons.waterGap',
        missingKey: 'checker.missing.hasWaterSource',
      }
    ),
    makeRule(
      'pmksy-docs',
      'hasBasicDocs',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.docsMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
  'smam-equipment': [
    makeRule(
      'smam-role',
      'applicantRole',
      (v) => v === 'farmer_owner' || v === 'group_fpo' || v === 'tenant_cultivator',
      {
        metKey: 'checker.reasons.smamRoleMet',
        notMetKey: 'checker.reasons.smamRoleGap',
        missingKey: 'checker.missing.applicantRole',
      }
    ),
    makeRule(
      'smam-need',
      'wantsMachinery',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.machineryMet',
        notMetKey: 'checker.reasons.machineryGap',
        missingKey: 'checker.missing.wantsMachinery',
      }
    ),
    makeRule(
      'smam-docs',
      'hasBasicDocs',
      (v) => v === 'yes' || v === 'partial',
      {
        metKey: 'checker.reasons.docsPartialMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
  kcc: [
    makeRule(
      'kcc-crop',
      'growingSeasonalCrop',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.cropMet',
        notMetKey: 'checker.reasons.cropGap',
        missingKey: 'checker.missing.growingSeasonalCrop',
      }
    ),
    makeRule(
      'kcc-role',
      'applicantRole',
      (v) => v === 'farmer_owner' || v === 'tenant_cultivator' || v === 'group_fpo',
      {
        metKey: 'checker.reasons.kccRoleMet',
        notMetKey: 'checker.reasons.kccRoleGap',
        missingKey: 'checker.missing.applicantRole',
      }
    ),
    makeRule(
      'kcc-docs',
      'hasBasicDocs',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.docsMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
  'pkvy-organic': [
    makeRule(
      'pkvy-interest',
      'interestedInOrganic',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.organicMet',
        notMetKey: 'checker.reasons.organicGap',
        missingKey: 'checker.missing.interestedInOrganic',
      }
    ),
    makeRule(
      'pkvy-land',
      'hasCultivableLand',
      (v) => v === 'yes',
      {
        metKey: 'checker.reasons.landMet',
        notMetKey: 'checker.reasons.landGap',
        missingKey: 'checker.missing.hasCultivableLand',
      }
    ),
    makeRule(
      'pkvy-docs',
      'hasBasicDocs',
      (v) => v === 'yes' || v === 'partial',
      {
        metKey: 'checker.reasons.docsPartialMet',
        notMetKey: 'checker.reasons.docsGap',
        missingKey: 'checker.missing.hasBasicDocs',
      }
    ),
  ],
};

export function getQuestionsForScheme(schemeId) {
  const rules = SCHEME_ELIGIBILITY_RULES[schemeId] || [];
  const fields = new Set(rules.map((r) => r.field));
  return ELIGIBILITY_QUESTIONS.filter((q) => fields.has(q.field));
}

export function evaluateSchemeEligibility(schemeId, profile = {}) {
  const rules = SCHEME_ELIGIBILITY_RULES[schemeId] || [];
  const metReasons = [];
  const notMetReasons = [];
  const missingInfo = [];

  for (const rule of rules) {
    const outcome = rule.evaluate(profile);
    if (outcome === 'met') {
      metReasons.push(rule.metKey);
    } else if (outcome === 'not_met') {
      notMetReasons.push(rule.notMetKey);
    } else {
      const q = ELIGIBILITY_QUESTIONS.find((item) => item.field === rule.field);
      missingInfo.push({
        field: rule.field,
        reasonKey: rule.missingKey,
        questionLabelKey: q?.labelKey || rule.missingKey,
      });
    }
  }

  let status = 'needs_info';
  if (notMetReasons.length > 0) {
    status = 'unlikely_match';
  } else if (missingInfo.length > 0) {
    status = 'needs_info';
  } else if (rules.length > 0 && metReasons.length === rules.length) {
    status = 'possible_match';
  }

  return {
    schemeId,
    status,
    metReasons,
    notMetReasons,
    missingInfo,
    score: {
      met: metReasons.length,
      notMet: notMetReasons.length,
      missing: missingInfo.length,
      total: rules.length,
    },
  };
}

const STATUS_ORDER = {
  possible_match: 0,
  needs_info: 1,
  unlikely_match: 2,
};

export function evaluateAllSchemes(profile = {}) {
  return SCHEMES.map((scheme) => ({
    scheme,
    evaluation: evaluateSchemeEligibility(scheme.id, profile),
  })).sort((a, b) => {
    const orderDiff = STATUS_ORDER[a.evaluation.status] - STATUS_ORDER[b.evaluation.status];
    if (orderDiff !== 0) {
      return orderDiff;
    }
    return b.evaluation.score.met - a.evaluation.score.met;
  });
}
