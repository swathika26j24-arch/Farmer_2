import { getItem, setItem } from './storageService';

export const PREFERENCE_KEYS = {
  ONBOARDING_COMPLETED: 'kisora.onboardingCompleted',
  LANGUAGE: 'kisora.language',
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

export async function getAppPreferences() {
  const [onboardingCompleted, language] = await Promise.all([
    getOnboardingCompleted(),
    getSavedLanguage(),
  ]);
  return { onboardingCompleted, language };
}
