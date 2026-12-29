import React, { createContext, useCallback, useContext, useState } from 'react';
import { getOnboardingCompleted, setOnboardingCompleted } from './preferencesService';

const PreferencesContext = createContext({
  onboardingCompleted: false,
  completeOnboarding: async () => {},
  replayOnboarding: async () => {},
  hydrateOnboarding: async () => false,
});

export function PreferencesProvider({ children, onReplayOnboarding }) {
  const [onboardingCompleted, setOnboardingCompletedState] = useState(false);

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

  return (
    <PreferencesContext.Provider
      value={{
        onboardingCompleted,
        completeOnboarding,
        replayOnboarding,
        hydrateOnboarding,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
