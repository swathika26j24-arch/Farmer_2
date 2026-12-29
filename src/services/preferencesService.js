import { getItem, setItem } from './storageService';

export const PREFERENCE_KEYS = {
  ONBOARDING_COMPLETED: 'kisora.onboardingCompleted',
  LANGUAGE: 'kisora.language',
  USER_SETTINGS: 'kisora.userSettings',
};

export const USER_STATE_OPTIONS = [
  { id: 'all_india', labelKey: 'profile.states.allIndia' },
  { id: 'tamil_nadu', labelKey: 'profile.states.tamilNadu' },
  { id: 'karnataka', labelKey: 'profile.states.karnataka' },
  { id: 'kerala', labelKey: 'profile.states.kerala' },
  { id: 'andhra_pradesh', labelKey: 'profile.states.andhraPradesh' },
  { id: 'telangana', labelKey: 'profile.states.telangana' },
  { id: 'maharashtra', labelKey: 'profile.states.maharashtra' },
  { id: 'other', labelKey: 'profile.states.other' },
];

export const DEFAULT_USER_SETTINGS = {
  preferredState: 'all_india',
  notificationsEnabled: true,
  docRemindersEnabled: true,
  followUpRemindersEnabled: true,
  largeText: false,
  highContrast: false,
  reduceMotion: false,
};

export async function getOnboardingCompleted() {
  const completed = await getItem(PREFERENCE_KEYS.ONBOARDING_COMPLETED, false);
  return completed === true;
}

export async function setOnboardingCompleted(completed) {
  return setItem(PREFERENCE_KEYS.ONBOARDING_COMPLETED, Boolean(completed));
}

export async function getSavedLanguage() {
  const lang = await getItem(PREFERENCE_KEYS.LANGUAGE, null);
  return lang === 'en' || lang === 'ta' ? lang : null;
}

export async function setSavedLanguage(language) {
  return setItem(PREFERENCE_KEYS.LANGUAGE, language);
}

export async function getUserSettings() {
  const stored = await getItem(PREFERENCE_KEYS.USER_SETTINGS, null);
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
    return { ...DEFAULT_USER_SETTINGS };
  }
  return { ...DEFAULT_USER_SETTINGS, ...stored };
}

export async function setUserSettings(settings) {
  return setItem(PREFERENCE_KEYS.USER_SETTINGS, {
    ...DEFAULT_USER_SETTINGS,
    ...settings,
  });
}

export async function getAppPreferences() {
  const [onboardingCompleted, language, userSettings] = await Promise.all([
    getOnboardingCompleted(),
    getSavedLanguage(),
    getUserSettings(),
  ]);
  return { onboardingCompleted, language, userSettings };
}
