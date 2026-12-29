import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_USER_SETTINGS,
  getOnboardingCompleted,
  getUserSettings,
  setOnboardingCompleted,
  setUserSettings,
} from './preferencesService';

const PreferencesContext = createContext({
  onboardingCompleted: false,
  settings: DEFAULT_USER_SETTINGS,
  updateSetting: () => {},
  resetSettings: async () => {},
  completeOnboarding: async () => {},
  replayOnboarding: async () => {},
  hydrateOnboarding: async () => false,
});

export function PreferencesProvider({ children, onReplayOnboarding }) {
  const [onboardingCompleted, setOnboardingCompletedState] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_USER_SETTINGS);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const savedSettings = await getUserSettings();
      if (mounted && savedSettings) {
        setSettings(savedSettings);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      setUserSettings(next);
      return next;
    });
  }, []);

  const resetSettings = useCallback(async () => {
    const defaults = { ...DEFAULT_USER_SETTINGS };
    setSettings(defaults);
    return setUserSettings(defaults);
  }, []);

  const hydrateOnboarding = useCallback(async () => {
    const completed = await getOnboardingCompleted();
    setOnboardingCompletedState(completed);
    return completed;
  }, []);

  const completeOnboarding = useCallback(async () => {
    setOnboardingCompletedState(true);
    await setOnboardingCompleted(true);
  }, []);

  const replayOnboarding = useCallback(async () => {
    setOnboardingCompletedState(false);
    await setOnboardingCompleted(false);
    if (onReplayOnboarding) {
      onReplayOnboarding();
    }
  }, [onReplayOnboarding]);

  const value = useMemo(
    () => ({
      onboardingCompleted,
      settings,
      updateSetting,
      resetSettings,
      completeOnboarding,
      replayOnboarding,
      hydrateOnboarding,
    }),
    [
      onboardingCompleted,
      settings,
      updateSetting,
      resetSettings,
      completeOnboarding,
      replayOnboarding,
      hydrateOnboarding,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
