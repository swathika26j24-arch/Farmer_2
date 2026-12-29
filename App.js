import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation';
import { OnboardingScreen, SplashScreen } from './src/screens';
import {
  CompareSchemesProvider,
  GuideProgressProvider,
  HistoryProvider,
  OfflineDataProvider,
  PreferencesProvider,
  RemindersProvider,
  SavedSchemesProvider,
  usePreferences,
} from './src/services';
import { LanguageProvider, useTranslation } from './src/translations';

function AppRoot({ stage, setStage }) {
  const { isLanguageLoaded } = useTranslation();
  const { hydrateOnboarding, completeOnboarding } = usePreferences();
  const [onboardingReady, setOnboardingReady] = useState(false);
  const [initialCompleted, setInitialCompleted] = useState(false);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const completed = await hydrateOnboarding();
      if (mounted) {
        setInitialCompleted(completed);
        setOnboardingReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [hydrateOnboarding]);

  useEffect(() => {
    if (stage === 'splash' && splashDone && onboardingReady && isLanguageLoaded) {
      setStage(initialCompleted ? 'main' : 'onboarding');
    }
  }, [stage, splashDone, onboardingReady, isLanguageLoaded, initialCompleted, setStage]);

  const handleSplashFinish = useCallback(() => {
    setSplashDone(true);
  }, []);

  const handleOnboardingComplete = useCallback(async () => {
    await completeOnboarding();
    setInitialCompleted(true);
    setStage('main');
  }, [completeOnboarding, setStage]);

  if (stage === 'splash') {
    return (
      <>
        <StatusBar style="light" />
        <SplashScreen onFinish={handleSplashFinish} />
      </>
    );
  }

  if (stage === 'onboarding') {
    return (
      <>
        <StatusBar style="dark" />
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <AppNavigator />
    </>
  );
}

export default function App() {
  const [stage, setStage] = useState('splash');

  const handleReplayOnboarding = useCallback(() => {
    setStage('onboarding');
  }, []);

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <PreferencesProvider onReplayOnboarding={handleReplayOnboarding}>
          <OfflineDataProvider>
            <SavedSchemesProvider>
              <CompareSchemesProvider>
                <GuideProgressProvider>
                  <HistoryProvider>
                    <RemindersProvider>
                      <AppRoot stage={stage} setStage={setStage} />
                    </RemindersProvider>
                  </HistoryProvider>
                </GuideProgressProvider>
              </CompareSchemesProvider>
            </SavedSchemesProvider>
          </OfflineDataProvider>
        </PreferencesProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
