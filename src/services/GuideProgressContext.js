import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

const GUIDE_PROGRESS_KEY = 'kisora.guideProgress';

const GuideProgressContext = createContext({
  isLoaded: false,
  progressByScheme: {},
  getSchemeProgress: () => ({
    completedSteps: [],
    completedDocs: [],
    doneStepsCount: 0,
    doneDocsCount: 0,
    completedTotal: 0,
    totalItems: 0,
    percentage: 0,
    nextStepIndex: 0,
    isStarted: false,
    isCompleted: false,
    updatedAt: null,
  }),
  toggleStep: () => {},
  toggleDocument: () => {},
  resetSchemeProgress: () => {},
  getLastActiveSchemeId: () => null,
});

function findNextStepIndex(completedSteps, totalSteps) {
  for (let i = 0; i < totalSteps; i += 1) {
    if (!completedSteps.includes(i)) {
      return i;
    }
  }
  return Math.max(0, totalSteps - 1);
}

export function GuideProgressProvider({ children }) {
  const [progressByScheme, setProgressByScheme] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await getItem(GUIDE_PROGRESS_KEY, {});
      if (mounted && stored && typeof stored === 'object' && !Array.isArray(stored)) {
        setProgressByScheme(stored);
      }
      if (mounted) {
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (next) => {
    setItem(GUIDE_PROGRESS_KEY, next);
  };

  const toggleStep = useCallback((schemeId, stepIndex, totalSteps = 0) => {
    if (!schemeId) {
      return;
    }
    setProgressByScheme((prev) => {
      const existing = prev[schemeId] || { completedSteps: [], completedDocs: [] };
      const currentSteps = Array.isArray(existing.completedSteps) ? existing.completedSteps : [];
      const exists = currentSteps.includes(stepIndex);
      const nextSteps = exists
        ? currentSteps.filter((idx) => idx !== stepIndex)
        : [...currentSteps, stepIndex].sort((a, b) => a - b);

      const next = {
        ...prev,
        [schemeId]: {
          completedSteps: nextSteps,
          completedDocs: Array.isArray(existing.completedDocs) ? existing.completedDocs : [],
          currentStep: findNextStepIndex(nextSteps, totalSteps),
          updatedAt: new Date().toISOString(),
        },
      };
      persist(next);
      return next;
    });
  }, []);

  const toggleDocument = useCallback((schemeId, docIndex) => {
    if (!schemeId) {
      return;
    }
    setProgressByScheme((prev) => {
      const existing = prev[schemeId] || { completedSteps: [], completedDocs: [] };
      const currentDocs = Array.isArray(existing.completedDocs) ? existing.completedDocs : [];
      const exists = currentDocs.includes(docIndex);
      const nextDocs = exists
        ? currentDocs.filter((idx) => idx !== docIndex)
        : [...currentDocs, docIndex].sort((a, b) => a - b);

      const next = {
        ...prev,
        [schemeId]: {
          completedSteps: Array.isArray(existing.completedSteps) ? existing.completedSteps : [],
          completedDocs: nextDocs,
          currentStep: existing.currentStep || 0,
          updatedAt: new Date().toISOString(),
        },
      };
      persist(next);
      return next;
    });
  }, []);

  const resetSchemeProgress = useCallback((schemeId) => {
    if (!schemeId) {
      return;
    }
    setProgressByScheme((prev) => {
      if (!prev[schemeId]) {
        return prev;
      }
      const next = { ...prev };
      delete next[schemeId];
      persist(next);
      return next;
    });
  }, []);

  const getSchemeProgress = useCallback(
    (schemeId, totalSteps = 0, totalDocs = 0) => {
      const entry = progressByScheme[schemeId] || {};
      const completedSteps = Array.isArray(entry.completedSteps)
        ? entry.completedSteps.filter((idx) => idx >= 0 && idx < totalSteps)
        : [];
      const completedDocs = Array.isArray(entry.completedDocs)
        ? entry.completedDocs.filter((idx) => idx >= 0 && idx < totalDocs)
        : [];

      const doneStepsCount = completedSteps.length;
      const doneDocsCount = completedDocs.length;
      const completedTotal = doneStepsCount + doneDocsCount;
      const totalItems = totalSteps + totalDocs;
      const percentage = totalItems > 0 ? Math.round((completedTotal / totalItems) * 100) : 0;
      const nextStepIndex = findNextStepIndex(completedSteps, totalSteps);

      return {
        completedSteps,
        completedDocs,
        doneStepsCount,
        doneDocsCount,
        completedTotal,
        totalItems,
        percentage,
        nextStepIndex,
        isStarted: completedTotal > 0,
        isCompleted: totalItems > 0 && completedTotal === totalItems,
        updatedAt: entry.updatedAt || null,
      };
    },
    [progressByScheme]
  );

  const getLastActiveSchemeId = useCallback(
    (excludeId = null) => {
      const entries = Object.entries(progressByScheme).filter(([id, data]) => {
        if (excludeId && id === excludeId) {
          return false;
        }
        const stepsCount = Array.isArray(data?.completedSteps) ? data.completedSteps.length : 0;
        const docsCount = Array.isArray(data?.completedDocs) ? data.completedDocs.length : 0;
        return stepsCount + docsCount > 0 && data?.updatedAt;
      });
      if (entries.length === 0) {
        return null;
      }
      entries.sort((a, b) => (b[1].updatedAt || '').localeCompare(a[1].updatedAt || ''));
      return entries[0][0];
    },
    [progressByScheme]
  );

  const value = useMemo(
    () => ({
      isLoaded,
      progressByScheme,
      getSchemeProgress,
      toggleStep,
      toggleDocument,
      resetSchemeProgress,
      getLastActiveSchemeId,
    }),
    [
      isLoaded,
      progressByScheme,
      getSchemeProgress,
      toggleStep,
      toggleDocument,
      resetSchemeProgress,
      getLastActiveSchemeId,
    ]
  );

  return (
    <GuideProgressContext.Provider value={value}>
      {children}
    </GuideProgressContext.Provider>
  );
}

export function useGuideProgress() {
  return useContext(GuideProgressContext);
}
