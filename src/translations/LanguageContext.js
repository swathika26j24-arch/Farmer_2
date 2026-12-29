import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as Localization from 'expo-localization';
import en from './en';
import ta from './ta';
import { getSavedLanguage, setSavedLanguage } from '../services/preferencesService';

const dictionaries = {
  en,
  ta,
};

export const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
];

const LanguageContext = createContext({
  language: 'en',
  isLanguageLoaded: false,
  setLanguage: async () => {},
  t: (key) => key,
  availableLanguages: ['en', 'ta'],
});

function resolveKey(dictionary, key) {
  return key.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, dictionary);
}

function interpolate(template, params) {
  if (!params || typeof template !== 'string') {
    return template;
  }
  return Object.entries(params).reduce(
    (result, [paramKey, paramValue]) =>
      result.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue)),
    template
  );
}

function getInitialLocale() {
  const locales = Localization.getLocales?.() || [];
  const deviceCode = locales[0]?.languageCode;
  if (deviceCode && dictionaries[deviceCode]) {
    return deviceCode;
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLocale);
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await getSavedLanguage();
      if (mounted && saved && dictionaries[saved]) {
        setLanguageState(saved);
      }
      if (mounted) {
        setIsLanguageLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = async (nextLanguage) => {
    if (!dictionaries[nextLanguage]) {
      return;
    }
    setLanguageState(nextLanguage);
    await setSavedLanguage(nextLanguage);
  };

  const value = useMemo(() => {
    const dictionary = dictionaries[language] || dictionaries.en;
    const t = (key, params) => {
      const raw = resolveKey(dictionary, key) ?? resolveKey(dictionaries.en, key) ?? key;
      return interpolate(raw, params);
    };
    return {
      language,
      isLanguageLoaded,
      setLanguage,
      t,
      availableLanguages: Object.keys(dictionaries),
    };
  }, [language, isLanguageLoaded]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  return useContext(LanguageContext);
}
