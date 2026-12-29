import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as Localization from 'expo-localization';
import en from './en';
import { getItem, setItem } from '../services/storageService';

const LANGUAGE_STORAGE_KEY = 'kisora.language';

const dictionaries = {
  en,
};

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

function resolveKey(dictionary, key) {
  return key.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, dictionary);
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

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await getItem(LANGUAGE_STORAGE_KEY);
      if (mounted && saved && dictionaries[saved]) {
        setLanguageState(saved);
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
    await setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
  };

  const value = useMemo(() => {
    const dictionary = dictionaries[language] || dictionaries.en;
    const t = (key) => resolveKey(dictionary, key) ?? resolveKey(dictionaries.en, key) ?? key;
    return {
      language,
      setLanguage,
      t,
      availableLanguages: Object.keys(dictionaries),
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  return useContext(LanguageContext);
}
