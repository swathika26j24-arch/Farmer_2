export const SCHEMES_DATASET_META = {
  datasetType: 'SAMPLE_DATA',
  isSampleData: true,
  label: 'Sample Data',
  labelTa: 'மாதிரி தரவு',
  disclaimer:
    'Sample dataset for app structure and preview only. Benefits, eligibility, documents, and steps are not officially verified—always confirm on the official portal before applying.',
  disclaimerTa:
    'இது செயலி முன்னோட்டத்திற்கான மாதிரி தரவு மட்டுமே. பலன்கள், தகுதி, ஆவணங்கள் மற்றும் படிகள் அதிகாரப்பூர்வமாக சரிபார்க்கப்படவில்லை—விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யவும்.',
  verificationDate: null,
  verificationStatus: 'Unverified sample data',
};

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

export const STATE_OPTIONS = [
  { id: 'all_india', labelKey: 'filters.states.allIndia' },
  { id: 'state_implemented', labelKey: 'filters.states.stateImplemented' },
  { id: 'bank_network', labelKey: 'filters.states.bankNetwork' },
];

export const BENEFIT_TYPE_OPTIONS = [
  { id: 'income_support', labelKey: 'filters.benefitTypes.incomeSupport' },
  { id: 'insurance', labelKey: 'filters.benefitTypes.insurance' },
  { id: 'subsidy', labelKey: 'filters.benefitTypes.subsidy' },
  { id: 'credit', labelKey: 'filters.benefitTypes.credit' },
  { id: 'certification', labelKey: 'filters.benefitTypes.certification' },
];

export const GOVERNMENT_LEVEL_OPTIONS = [
  { id: 'central', labelKey: 'filters.govLevels.central' },
  { id: 'central_state', labelKey: 'filters.govLevels.centralState' },
  { id: 'bank_partnered', labelKey: 'filters.govLevels.bankPartnered' },
];

// SAMPLE DATA ONLY: Do not treat benefit, eligibility, document, or step entries
// as officially verified scheme terms. Always verify on the listed official portal.
export const SCHEMES = [
  {
    id: 'pm-kisan',
    category: 'income',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'PM-KISAN (Sample Entry)',
    titleTa: 'PM-KISAN (மாதிரி பதிவு)',
    summary: 'Central income-support scheme overview. Check official portal for current rules and payout details.',
    summaryTa: 'மத்திய வருமான ஆதரவு திட்ட சுருக்கம். நடப்பு விதிகள் மற்றும் தொகைக்கு அதிகாரப்பூர்வ தளத்தைப் பார்க்கவும்.',
    badge: 'Sample · Income Aid',
    badgeTa: 'மாதிரி · வருமான உதவி',
    benefit: 'Verify amount on portal',
    benefitTa: 'தொகையை தளத்தில் பார்க்கவும்',
    benefits: [
      'Sample summary: Intended as periodic direct income assistance for eligible farmer families.',
      'Exact installment amount, frequency, and e-KYC rules must be confirmed on the official portal.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: தகுதியுள்ள விவசாயக் குடும்பங்களுக்கான நேரடி வருமான ஆதரவு.',
      'சரியான தவணை தொகை மற்றும் e-KYC விதிகளை அதிகாரப்பூர்வ இணையதளத்தில் சரிபார்க்கவும்.',
    ],
    eligibility: [
      'Sample placeholder: Cultivable landholding farmer families as defined under official scheme guidelines.',
      'Sample placeholder: Check official exclusion rules and state land-record seeding requirements.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: அதிகாரப்பூர்வ வழிகாட்டுதல்களின்படி விவசாய நிலம் உள்ள குடும்பங்கள்.',
      'விலக்கு விதிகள் மற்றும் நில ஆவண இணைப்புத் தேவைகளை அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.',
    ],
    documents: [
      'Identity proof (verify accepted ID types on portal)',
      'Landholding record (as required by your state)',
      'Bank account details linked for DBT',
    ],
    documentsTa: [
      'அடையாளச் சான்று (தளத்தில் ஏற்கப்படும் சான்றுகளைப் பார்க்கவும்)',
      'மாநிலத்திற்கு ஏற்ப நில உரிமை ஆவணம்',
      'DBT இணைக்கப்பட்ட வங்கி கணக்கு விவரம்',
    ],
    documentsCount: 3,
    steps: [
      'Open the official PM-KISAN portal and review current eligibility guidelines.',
      'Prepare required identity, land, and bank details.',
      'Complete farmer registration / e-KYC via the official portal or authorized CSC/agriculture office.',
      'Track application status on the official portal.',
    ],
    stepsTa: [
      'அதிகாரப்பூர்வ PM-KISAN இணையதளத்தைத் திறந்து தகுதி விதிகளைப் படிக்கவும்.',
      'தேவையான அடையாளம், நிலம் மற்றும் வங்கி விவரங்களைத் தயார் செய்யவும்.',
      'அதிகாரப்பூர்வ தளம் அல்லது அங்கீகரிக்கப்பட்ட மையம் மூலம் பதிவு / e-KYC செய்யவும்.',
      'விண்ணப்ப நிலையை அதிகாரப்பூர்வ தளத்தில் கண்காணிக்கவும்.',
    ],
    state: 'All India (Central Scheme — Sample)',
    stateTa: 'அனைத்து இந்தியா (மத்திய திட்டம் — மாதிரி)',
    stateCode: 'all_india',
    benefitType: 'income_support',
    governmentLevel: 'central',
    officialUrl: 'https://pmkisan.gov.in',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
  },
  {
    id: 'pmfby',
    category: 'insurance',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'PMFBY Crop Insurance (Sample Entry)',
    titleTa: 'PMFBY பயிர் காப்பீடு (மாதிரி பதிவு)',
    summary: 'Crop insurance scheme overview. Verify notified crops, premium rates, and cut-off dates officially.',
    summaryTa: 'பயிர் காப்பீட்டுத் திட்ட சுருக்கம். அறிவிக்கப்பட்ட பயிர்கள், பிரிமியம் மற்றும் கடைசி தேதிகளை தளத்தில் பார்க்கவும்.',
    badge: 'Sample · Insurance',
    badgeTa: 'மாதிரி · காப்பீடு',
    benefit: 'Verify rates on portal',
    benefitTa: 'விகிதத்தை தளத்தில் பார்க்கவும்',
    benefits: [
      'Sample summary: Designed to help protect insured crops against notified weather and natural risks.',
      'Exact sum insured, farmer premium share, and claim rules vary by crop and state—verify officially.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: அறிவிக்கப்பட்ட இயற்கை இடர்களில் இருந்து காப்பீடு செய்யப்பட்ட பயிர்களைப் பாதுகாக்க உதவுகிறது.',
      'காப்பீட்டுத் தொகை, பிரிமியம் மற்றும் இழப்பீட்டு விதிகள் பயிர் மற்றும் மாநிலத்திற்கு ஏற்ப மாறும்—அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.',
    ],
    eligibility: [
      'Sample placeholder: Farmers cultivating notified crops in notified areas during the relevant season.',
      'Sample placeholder: Confirm loanee vs. non-loanee enrollment rules for your district.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: அறிவிக்கப்பட்ட பகுதிகளில் பருவ பயிர் சாகுபடி செய்யும் விவசாயிகள்.',
      'உங்கள் மாவட்டத்திற்கான கடன்/கடனில்லா பதிவு விதிகளை உறுதிசெய்யவும்.',
    ],
    documents: [
      'Identity proof',
      'Land record / tenancy document (per state rules)',
      'Sowing certificate or crop declaration (if required)',
      'Bank passbook details',
    ],
    documentsTa: [
      'அடையாளச் சான்று',
      'நில ஆவணம் / குத்தகை ஆவணம் (மாநில விதிகளின்படி)',
      'பயிர் சாகுபடி சான்றிதழ் (தேவைப்பட்டால்)',
      'வங்கி கணக்கு புத்தக விவரம்',
    ],
    documentsCount: 4,
    steps: [
      'Visit the official PMFBY portal to check notified crops and cut-off dates for your area.',
      'Use official calculators or local agriculture office guidance to check applicable premium.',
      'Enroll through the official portal, participating bank, or authorized insurance intermediary before the deadline.',
      'Save your policy receipt for future status or claim tracking.',
    ],
    stepsTa: [
      'PMFBY தளத்தில் உங்கள் பகுதிக்கான அறிவிக்கப்பட்ட பயிர்கள் மற்றும் கடைசி தேதிகளைப் பார்க்கவும்.',
      'பொருந்தும் பிரிமியத்தை அதிகாரப்பூர்வ தளம் அல்லது வேளாண் அலுவலகம் மூலம் அறியவும்.',
      'கடைசி தேதிக்குள் தளம், வங்கி அல்லது அங்கீகரிக்கப்பட்ட மையம் வழியாக பதிவு செய்யவும்.',
      'பிற்கால தேவைக்காக காப்பீட்டு ரசீதை பாதுகாக்கவும்.',
    ],
    state: 'All India / State-Notified (Sample)',
    stateTa: 'அனைத்து இந்தியா / மாநில அறிவிப்பு (மாதிரி)',
    stateCode: 'state_implemented',
    benefitType: 'insurance',
    governmentLevel: 'central_state',
    officialUrl: 'https://pmfby.gov.in',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
  },
  {
    id: 'pmksy-drip',
    category: 'irrigation',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'PMKSY Irrigation (Sample Entry)',
    titleTa: 'PMKSY பாசனத் திட்டம் (மாதிரி பதிவு)',
    summary: 'Micro-irrigation support overview. Verify subsidy percentages and vendor lists with your state.',
    summaryTa: 'நுண்ணீர் பாசன ஆதரவு சுருக்கம். மானிய விகிதம் மற்றும் நிறுவனப் பட்டியலை மாநில தளத்தில் பார்க்கவும்.',
    badge: 'Sample · Irrigation',
    badgeTa: 'மாதிரி · பாசனம்',
    benefit: 'Verify subsidy on portal',
    benefitTa: 'மானியத்தை தளத்தில் பார்க்கவும்',
    benefits: [
      'Sample summary: Supports water-use efficiency such as drip and sprinkler irrigation systems.',
      'Exact subsidy share and eligible acreage caps vary by state and farmer category—verify officially.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: சொட்டு நீர் மற்றும் தெளிப்பு நீர் பாசன அமைப்புகளை ஊக்குவிக்கிறது.',
      'மானிய சதவீதம் மற்றும் நில வரம்பு மாநிலத்திற்கு ஏற்ப மாறும்—அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.',
    ],
    eligibility: [
      'Sample placeholder: Farmers with access to a water source and cultivable land as per state norms.',
      'Sample placeholder: Check state agriculture/horticulture department guidelines for category rules.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: மாநில விதிகளின்படி நீர்வளம் மற்றும் சாகுபடி நிலம் உள்ள விவசாயிகள்.',
      'பிரிவு வாரியான விதிகளை மாநில வேளாண் / தோட்டக்கலை துறையில் சரிபார்க்கவும்.',
    ],
    documents: [
      'Identity proof',
      'Land ownership / sketch record (per state rules)',
      'Bank account details',
      'Water source / soil details (if requested by state)',
    ],
    documentsTa: [
      'அடையாளச் சான்று',
      'நில உரிமை / வரைபட ஆவணம் (மாநில விதிகளின்படி)',
      'வங்கி கணக்கு விவரம்',
      'நீர் ஆதாரம் / மண் விவரம் (மாநிலம் கோரினால்)',
    ],
    documentsCount: 4,
    steps: [
      'Review official PMKSY details and your state micro-irrigation implementation guidelines.',
      'Verify approved equipment suppliers and cost norms with the local agriculture/horticulture office.',
      'Submit the application with required records through the official state/central channel.',
      'Complete field verification as instructed before installation/disbursement.',
    ],
    stepsTa: [
      'PMKSY தளம் மற்றும் உங்கள் மாநில நுண்ணீர் பாசன வழிகாட்டுதல்களைப் படிக்கவும்.',
      'அங்கீகரிக்கப்பட்ட நிறுவனங்கள் மற்றும் விலை விவரங்களை உள்ளூர் அலுவலகத்தில் சரிபார்க்கவும்.',
      'தேவையான ஆவணங்களுடன் அதிகாரப்பூர்வ தளம்/அலுவலகம் மூலம் விண்ணப்பிக்கவும்.',
      'அறிவுறுத்தியபடி கள ஆய்வை நிறைவு செய்யவும்.',
    ],
    state: 'All India / State Implemented (Sample)',
    stateTa: 'அனைத்து இந்தியா / மாநில செயலாக்கம் (மாதிரி)',
    stateCode: 'state_implemented',
    benefitType: 'subsidy',
    governmentLevel: 'central_state',
    officialUrl: 'https://pmksy.gov.in',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
  },
  {
    id: 'smam-equipment',
    category: 'equipment',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'SMAM Farm Machinery (Sample Entry)',
    titleTa: 'SMAM வேளாண் இயந்திரம் (மாதிரி பதிவு)',
    summary: 'Farm mechanization overview. Verify eligible machinery and subsidy ceilings on the official portal.',
    summaryTa: 'வேளாண் இயந்திர மானிய சுருக்கம். தகுதியான இயந்திரங்கள் மற்றும் உச்சவரம்பை தளத்தில் பார்க்கவும்.',
    badge: 'Sample · Equipment',
    badgeTa: 'மாதிரி · உபகரணங்கள்',
    benefit: 'Verify subsidy on portal',
    benefitTa: 'மானியத்தை தளத்தில் பார்க்கவும்',
    benefits: [
      'Sample summary: Aims to support access to agricultural machinery and custom hiring centres.',
      'Exact subsidy limits depend on equipment model, state quota, and farmer category—verify officially.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: வேளாண் இயந்திரங்கள் மற்றும் வாடகை மையங்களை அணுக உதவுகிறது.',
      'சரியான மானிய வரம்பு இயந்திரம் மற்றும் மாநிலத்திற்கு ஏற்ப மாறும்—அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.',
    ],
    eligibility: [
      'Sample placeholder: Individual farmers, FPOs, cooperatives, or entrepreneurs as specified on the portal.',
      'Sample placeholder: Check state-specific quota and prior-subsidy waiting rules.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: தளத்தில் குறிப்பிட்டுள்ளபடி தனி விவசாயிகள், FPO, கூட்டுறவு அமைப்புகள்.',
      'மாநில ஒதுக்கீடு மற்றும் முந்தைய மானிய விதிகளை சரிபார்க்கவும்.',
    ],
    documents: [
      'Identity proof',
      'Land record (if applicable)',
      'Bank passbook details',
      'Equipment quotation from an approved supplier',
    ],
    documentsTa: [
      'அடையாளச் சான்று',
      'நில ஆவணம் (பொருந்தினால்)',
      'வங்கி கணக்கு புத்தக விவரம்',
      'அங்கீகரிக்கப்பட்ட விற்பனையாளர் விலைப்புள்ளி',
    ],
    documentsCount: 4,
    steps: [
      'Check the official AgriMachinery portal for current scheme guidelines and state availability.',
      'Select an eligible implement/machine listed by the state department.',
      'Register and upload requested documents via the official portal or district agriculture office.',
      'Await approval before purchasing equipment, following official verification rules.',
    ],
    stepsTa: [
      'AgriMachinery தளத்தில் நடப்பு விதிகள் மற்றும் மாநில இருப்பை சரிபார்க்கவும்.',
      'மாநில துறை பட்டியலிட்டுள்ள தகுதியான இயந்திரத்தைத் தேர்வு செய்யவும்.',
      'அதிகாரப்பூர்வ தளம் அல்லது மாவட்ட வேளாண் அலுவலகம் மூலம் விண்ணப்பிக்கவும்.',
      'ஒப்புதல் பெற்ற பின்னரே வாங்கி, சரிபார்ப்பு விதிகளைப் பின்பற்றவும்.',
    ],
    state: 'All India / State Implemented (Sample)',
    stateTa: 'அனைத்து இந்தியா / மாநில செயலாக்கம் (மாதிரி)',
    stateCode: 'state_implemented',
    benefitType: 'subsidy',
    governmentLevel: 'central_state',
    officialUrl: 'https://agrimachinery.nic.in',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
  },
  {
    id: 'kcc',
    category: 'credit',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'Kisan Credit Card (Sample Entry)',
    titleTa: 'கிசான் கடன் அட்டை (மாதிரி பதிவு)',
    summary: 'Agricultural credit card overview. Confirm current interest rates, limits, and terms with your bank.',
    summaryTa: 'விவசாய கடன் அட்டை சுருக்கம். நடப்பு வட்டி விகிதம் மற்றும் வரம்பை வங்கியில் உறுதிசெய்யவும்.',
    badge: 'Sample · Credit',
    badgeTa: 'மாதிரி · கடன் உதவி',
    benefit: 'Verify terms with bank',
    benefitTa: 'விதிகளை வங்கியில் சரிபார்க்கவும்',
    benefits: [
      'Sample summary: Provides short-term credit access for farming and related working-capital needs.',
      'Exact credit limits, interest rates, and subvention terms must be confirmed with the issuing bank.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: விவசாயம் மற்றும் நடைமுறை மூலதன தேவைகளுக்கு குறுகிய கால கடன் அணுகல்.',
      'கடன் வரம்பு, வட்டி விகிதம் மற்றும் சலுகைகளை வழங்கும் வங்கியில் உறுதிசெய்யவும்.',
    ],
    eligibility: [
      'Sample placeholder: Individual/joint farmers, tenant farmers, SHGs, or allied-sector applicants per bank norms.',
      'Sample placeholder: Confirm bank-specific credit assessment requirements.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: வங்கி விதிகளின்படி விவசாயிகள், குத்தகைதாரர்கள், சுயஉதவி குழுக்கள்.',
      'வங்கியின் கடன் மதிப்பீட்டு தேவைகளை உறுதிசெய்யவும்.',
    ],
    documents: [
      'Identity & address proof',
      'Landholding or cultivation proof',
      'Passport-size photographs (per bank requirement)',
    ],
    documentsTa: [
      'அடையாள மற்றும் முகவரி சான்று',
      'நில உரிமை அல்லது சாகுபடி சான்று',
      'புகைப்படங்கள் (வங்கி தேவைக்கேற்ப)',
    ],
    documentsCount: 3,
    steps: [
      'Review general scheme overview on myScheme or inquire directly at your bank branch.',
      'Confirm required KYC, land/crop details, and current interest/repayment terms.',
      'Submit the KCC application form at a participating bank branch or its official digital channel.',
      'Follow up with the bank for sanction and card issuance details.',
    ],
    stepsTa: [
      'myScheme தளத்தில் பொதுத் தகவலைப் பார்க்கவும் அல்லது உங்கள் வங்கி கிளையில் விசாரிக்கவும்.',
      'KYC, நில/பயிர் விவரம் மற்றும் நடப்பு வட்டி/திருப்பி செலுத்தும் விதிகளை உறுதிசெய்யவும்.',
      'வங்கி கிளை அல்லது அதிகாரப்பூர்வ இணைய சேவை மூலம் விண்ணப்பிக்கவும்.',
      'கடன் ஒப்புதல் மற்றும் அட்டை வழங்கும் நிலையை வங்கியில் தொடரவும்.',
    ],
    state: 'All India (Bank-Issued — Sample)',
    stateTa: 'அனைத்து இந்தியா (வங்கி மூலம் — மாதிரி)',
    stateCode: 'bank_network',
    benefitType: 'credit',
    governmentLevel: 'bank_partnered',
    officialUrl: 'https://www.myscheme.gov.in/schemes/kisan-credit-card',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
  },
  {
    id: 'pkvy-organic',
    category: 'organic',
    isSampleData: true,
    dataLabel: 'Sample Data',
    dataLabelTa: 'மாதிரி தரவு',
    title: 'PKVY Organic Farming (Sample Entry)',
    titleTa: 'PKVY இயற்கை விவசாயம் (மாதிரி பதிவு)',
    summary: 'Organic farming cluster overview. Verify cluster guidelines and assistance amounts on the official portal.',
    summaryTa: 'இயற்கை விவசாய குழு திட்ட சுருக்கம். குழு விதிகள் மற்றும் உதவித் தொகையை தளத்தில் பார்க்கவும்.',
    badge: 'Sample · Organic',
    badgeTa: 'மாதிரி · இயற்கை வழி',
    benefit: 'Verify aid on portal',
    benefitTa: 'உதவியை தளத்தில் பார்க்கவும்',
    benefits: [
      'Sample summary: Encourages cluster-based organic farming, certification, and input practices.',
      'Exact financial assistance norms and certification timelines must be verified on the official portal.',
    ],
    benefitsTa: [
      'மாதிரி குறிப்பு: குழு அடிப்படையிலான இயற்கை விவசாயம் மற்றும் சான்றிதழை ஊக்குவிக்கிறது.',
      'நிதி உதவி விதிகள் மற்றும் சான்றிதழ் கால அளவை அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.',
    ],
    eligibility: [
      'Sample placeholder: Farmer clusters/groups meeting official participation guidelines in participating states.',
      'Sample placeholder: Check local agriculture office notices for active cluster enrollments.',
    ],
    eligibilityTa: [
      'மாதிரி குறிப்பு: பங்கேற்கும் மாநிலங்களில் அதிகாரப்பூர்வ விதிகளுக்கு ஏற்ப விவசாய குழுக்கள்.',
      'நடப்பு குழு சேர்க்கைக்கு உள்ளூர் வேளாண் அலுவலக அறிவிப்புகளைப் பார்க்கவும்.',
    ],
    documents: [
      'Identity proof',
      'Land record details',
      'Bank account details',
      'Cluster/group membership record (if required)',
    ],
    documentsTa: [
      'அடையாளச் சான்று',
      'நில ஆவண விவரம்',
      'வங்கி கணக்கு விவரம்',
      'குழு உறுப்பினர் ஆவணம் (தேவைப்பட்டால்)',
    ],
    documentsCount: 4,
    steps: [
      'Visit the official PGS-India / NCONF portal to review organic certification and PKVY details.',
      'Contact your district agriculture office to check whether an active organic cluster is open.',
      'Complete group/farmer registration with the required documents.',
      'Follow certification and record-keeping guidelines specified by the implementing agency.',
    ],
    stepsTa: [
      'அதிகாரப்பூர்வ PGS-India / NCONF தளத்தில் PKVY மற்றும் சான்றிதழ் விவரங்களைப் பார்க்கவும்.',
      'மாவட்ட வேளாண் அலுவலகத்தில் நடப்பு இயற்கை விவசாய குழு உள்ளதா என அறியவும்.',
      'தேவையான ஆவணங்களுடன் குழு / விவசாயி பதிவை நிறைவு செய்யவும்.',
      'செயல்படுத்தும் நிறுவனம் குறிப்பிடும் சான்றிதழ் விதிகளைப் பின்பற்றவும்.',
    ],
    state: 'All India / State Implemented (Sample)',
    stateTa: 'அனைத்து இந்தியா / மாநில செயலாக்கம் (மாதிரி)',
    stateCode: 'state_implemented',
    benefitType: 'certification',
    governmentLevel: 'central_state',
    officialUrl: 'https://pgsindia-ncof.gov.in',
    verificationDate: null,
    verificationStatus: 'Unverified — sample data',
    verificationStatusTa: 'சரிபார்க்கப்படவில்லை — மாதிரி தரவு',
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

export function getSchemeList(scheme, field, language) {
  if (!scheme) {
    return [];
  }
  if (language === 'ta' && Array.isArray(scheme[`${field}Ta`])) {
    return scheme[`${field}Ta`];
  }
  return Array.isArray(scheme[field]) ? scheme[field] : [];
}

export function getSchemeById(id) {
  return SCHEMES.find((item) => item.id === id) || null;
}

export function getCategoryCount(categoryId) {
  return SCHEMES.filter((item) => item.category === categoryId).length;
}

export function filterSchemes(query = '', categoryId = null, extra = {}) {
  const {
    stateCode = null,
    benefitType = null,
    governmentLevel = null,
    savedOnly = false,
    savedIds = [],
  } = extra || {};

  const normalized = query
    .trim()
    .toLowerCase()
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ');

  return SCHEMES.filter((scheme) => {
    if (categoryId && scheme.category !== categoryId) {
      return false;
    }
    if (stateCode && scheme.stateCode !== stateCode) {
      return false;
    }
    if (benefitType && scheme.benefitType !== benefitType) {
      return false;
    }
    if (governmentLevel && scheme.governmentLevel !== governmentLevel) {
      return false;
    }
    if (savedOnly && !savedIds.includes(scheme.id)) {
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
      scheme.state,
      scheme.stateTa,
      scheme.stateCode,
      scheme.benefitType,
      scheme.governmentLevel,
    ]
      .join(' ')
      .toLowerCase()
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ');
    return haystack.includes(normalized);
  });
}
