export const SCHEME_CATEGORIES = [
  {
    id: 'income',
    icon: 'cash-outline',
    labelKey: 'categories.income',
    iconVariant: 'wheat',
  },
  {
    id: 'insurance',
    icon: 'shield-checkmark-outline',
    labelKey: 'categories.insurance',
    iconVariant: 'soft',
  },
  {
    id: 'irrigation',
    icon: 'water-outline',
    labelKey: 'categories.irrigation',
    iconVariant: 'cream',
  },
  {
    id: 'equipment',
    icon: 'construct-outline',
    labelKey: 'categories.equipment',
    iconVariant: 'wheat',
  },
  {
    id: 'credit',
    icon: 'card-outline',
    labelKey: 'categories.credit',
    iconVariant: 'soft',
  },
  {
    id: 'organic',
    icon: 'leaf-outline',
    labelKey: 'categories.organic',
    iconVariant: 'cream',
  },
];

export const SCHEMES = [
  {
    id: 'pm-kisan',
    category: 'income',
    title: 'PM-KISAN Income Support',
    titleTa: 'PM-KISAN வருமான ஆதரவு',
    summary: 'Direct yearly income assistance deposited to eligible farmer families.',
    summaryTa: 'தகுதியுள்ள விவசாயக் குடும்பங்களுக்கு நேரடி வருடாந்திர வருமான உதவி.',
    benefit: '₹6,000 / year',
    benefitTa: '₹6,000 / ஆண்டு',
    badge: 'Income Aid',
    badgeTa: 'வருமான உதவி',
    documentsCount: 3,
  },
  {
    id: 'pmfby',
    category: 'insurance',
    title: 'PMFBY Crop Insurance',
    titleTa: 'PMFBY பயிர் காப்பீடு',
    summary: 'Financial protection against crop loss from natural calamities and pests.',
    summaryTa: 'இயற்கை பேரிடர் மற்றும் பூச்சி தாக்குதல் பயிர் இழப்புக்கு நிதி பாதுகாப்பு.',
    benefit: 'Low 2% premium',
    benefitTa: '2% குறைந்த பிரிமியம்',
    badge: 'Protection',
    badgeTa: 'பாதுகாப்பு',
    documentsCount: 3,
  },
  {
    id: 'pmksy-drip',
    category: 'irrigation',
    title: 'PMKSY Drip Irrigation',
    titleTa: 'PMKSY சொட்டு நீர் பாசனம்',
    summary: 'Subsidy for micro-irrigation systems to conserve water and boost yield.',
    summaryTa: 'நீர் சேமிப்பு மற்றும் மகசூலை அதிகரிக்க நுண்ணீர் பாசன மானியம்.',
    benefit: 'Up to 55% subsidy',
    benefitTa: '55% வரை மானியம்',
    badge: 'Subsidy',
    badgeTa: 'மானியம்',
    documentsCount: 4,
  },
  {
    id: 'smam-equipment',
    category: 'equipment',
    title: 'Farm Mechanization Aid',
    titleTa: 'வேளாண் இயந்திர மானியம்',
    summary: 'Support for purchasing tractors, tillers, harvesters, and modern tools.',
    summaryTa: 'டிராக்டர், டில்லர் மற்றும் நவீன வேளாண் கருவிகள் வாங்க மானியம்.',
    benefit: 'Up to 50% subsidy',
    benefitTa: '50% வரை மானியம்',
    badge: 'Equipment',
    badgeTa: 'உபகரணங்கள்',
    documentsCount: 4,
  },
  {
    id: 'kcc',
    category: 'credit',
    title: 'Kisan Credit Card (KCC)',
    titleTa: 'கிசான் கடன் அட்டை (KCC)',
    summary: 'Flexible short-term crop credit with reduced interest for timely repayment.',
    summaryTa: 'உரிய நேரத்தில் செலுத்தும் விவசாயிகளுக்கு குறைந்த வட்டியில் பயிர் கடன்.',
    benefit: '4% effective interest',
    benefitTa: '4% குறைந்த வட்டி',
    badge: 'Credit',
    badgeTa: 'கடன் உதவி',
    documentsCount: 2,
  },
  {
    id: 'pkvy-organic',
    category: 'organic',
    title: 'PKVY Organic Farming',
    titleTa: 'PKVY இயற்கை விவசாயம்',
    summary: 'Cluster-based assistance for organic certification, inputs, and marketing.',
    summaryTa: 'இயற்கை சான்றிதழ், இடுபொருட்கள் மற்றும் சந்தைப்படுத்துதலுக்கு நிதி உதவி.',
    benefit: '₹31,500 / hectare',
    benefitTa: '₹31,500 / ஹெக்டேர்',
    badge: 'Organic',
    badgeTa: 'இயற்கை வழி',
    documentsCount: 3,
  },
];

export const RECENT_ACTIVITY = [
  {
    id: 'act-1',
    icon: 'document-text-outline',
    iconVariant: 'cream',
    titleKey: 'home.activity.viewedPmKisan',
    timeKey: 'home.activity.timeToday',
    type: 'scheme',
    schemeId: 'pm-kisan',
  },
  {
    id: 'act-2',
    icon: 'git-compare-outline',
    iconVariant: 'wheat',
    titleKey: 'home.activity.comparedIrrigation',
    timeKey: 'home.activity.timeYesterday',
    type: 'compare',
  },
  {
    id: 'act-3',
    icon: 'checkmark-circle-outline',
    iconVariant: 'soft',
    titleKey: 'home.activity.checkedEligibility',
    timeKey: 'home.activity.timeTwoDays',
    type: 'eligibility',
  },
];

export const GUIDE_SHORTCUTS = [
  {
    id: 'guide-apply',
    icon: 'compass-outline',
    iconVariant: 'primary',
    titleKey: 'home.guides.applyTitle',
    descKey: 'home.guides.applyDesc',
    route: 'Guide',
    params: { topic: 'apply' },
  },
  {
    id: 'guide-docs',
    icon: 'folder-open-outline',
    iconVariant: 'wheat',
    titleKey: 'home.guides.docsTitle',
    descKey: 'home.guides.docsDesc',
    route: 'Guide',
    params: { topic: 'documents' },
  },
  {
    id: 'guide-compare',
    icon: 'git-compare-outline',
    iconVariant: 'soft',
    titleKey: 'home.guides.compareTitle',
    descKey: 'home.guides.compareDesc',
    route: 'Compare',
  },
  {
    id: 'guide-help',
    icon: 'help-circle-outline',
    iconVariant: 'cream',
    titleKey: 'home.guides.helpTitle',
    descKey: 'home.guides.helpDesc',
    route: 'Help',
  },
];

export function getSchemeText(scheme, field, language) {
  if (!scheme) {
    return '';
  }
  if (language === 'ta' && scheme[`${field}Ta`]) {
    return scheme[`${field}Ta`];
  }
  return scheme[field] || '';
}

export function getSchemeById(id) {
  return SCHEMES.find((item) => item.id === id) || null;
}

export function getCategoryCount(categoryId) {
  return SCHEMES.filter((item) => item.category === categoryId).length;
}

export function filterSchemes(query = '', categoryId = null) {
  const normalized = query.trim().toLowerCase();

  return SCHEMES.filter((scheme) => {
    if (categoryId && scheme.category !== categoryId) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      scheme.title,
      scheme.titleTa,
      scheme.summary,
      scheme.summaryTa,
      scheme.badge,
      scheme.badgeTa,
      scheme.category,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
