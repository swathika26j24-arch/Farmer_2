import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';

const GUIDE_PROGRESS_KEY = 'kisora.guideProgress';

export const DOC_STATUS = {
  PREPARED: 'prepared',
  PENDING: 'pending',
  NOT_APPLICABLE: 'na',
};

const VALID_DOC_STATUSES = new Set([
  DOC_STATUS.PREPARED,
  DOC_STATUS.PENDING,
  DOC_STATUS.NOT_APPLICABLE,
]);

const GuideProgressContext = createContext({
  isLoaded: false,
  progressByScheme: {},
  getSchemeProgress: () => ({
    completedSteps: [],
    docStatuses: {},
    doneStepsCount: 0,
    preparedDocsCount: 0,
    pendingDocsCount: 0,
    naDocsCount: 0,
    applicableDocsCount: 0,
    docsPercentage: 0,
    completedTotal: 0,
    totalItems: 0,
    percentage: 0,
    nextStepIndex: 0,
    isStarted: false,
    isCompleted: false,
    updatedAt: null,
  }),
  toggleStep: () => {},
  setDocumentStatus: () => {},
  resetSchemeProgress: () => {},
  resetAllProgress: () => {},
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

// Normalize legacy completedDocs array to docStatuses map safely
function normalizeDocStatuses(entry) {
  const map = {};
  if (entry?.docStatuses && typeof entry.docStatuses === 'object') {
    Object.entries(entry.docStatuses).forEach(([key, val]) => {
      if (VALID_DOC_STATUSES.has(val)) {
        map[key] = val;
      }
    });
  } else if (Array.isArray(entry?.completedDocs)) {
    entry.completedDocs.forEach((idx) => {
      map[String(idx)] = DOC_STATUS.PREPARED;
    });
  }
  return map;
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
      const existing = prev[schemeId] || { completedSteps: [], docStatuses: {} };
      const currentSteps = Array.isArray(existing.completedSteps) ? existing.completedSteps : [];
      const exists = currentSteps.includes(stepIndex);
      const nextSteps = exists
        ? currentSteps.filter((idx) => idx !== stepIndex)
        : [...currentSteps, stepIndex].sort((a, b) => a - b);

      const next = {
        ...prev,
        [schemeId]: {
          completedSteps: nextSteps,
          docStatuses: normalizeDocStatuses(existing),
          currentStep: findNextStepIndex(nextSteps, totalSteps),
          updatedAt: new Date().toISOString(),
        },
      };
      persist(next);
      return next;
    });
  }, []);

  const setDocumentStatus = useCallback((schemeId, docIndex, status) => {
    if (!schemeId || !VALID_DOC_STATUSES.has(status)) {
      return;
    }
    setProgressByScheme((prev) => {
      const existing = prev[schemeId] || { completedSteps: [], docStatuses: {} };
      const docStatuses = {
        ...normalizeDocStatuses(existing),
        [String(docIndex)]: status,
      };

      const next = {
        ...prev,
        [schemeId]: {
          completedSteps: Array.isArray(existing.completedSteps) ? existing.completedSteps : [],
          docStatuses,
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

  const resetAllProgress = useCallback(async () => {
    setProgressByScheme({});
    return setItem(GUIDE_PROGRESS_KEY, {});
  }, []);

  const getSchemeProgress = useCallback(
    (schemeId, totalSteps = 0, totalDocs = 0) => {
      const entry = progressByScheme[schemeId] || {};
      const completedSteps = Array.isArray(entry.completedSteps)
        ? entry.completedSteps.filter((idx) => idx >= 0 && idx < totalSteps)
        : [];
      const docStatuses = normalizeDocStatuses(entry);

      let preparedDocsCount = 0;
      let pendingDocsCount = 0;
      let naDocsCount = 0;

      for (let i = 0; i < totalDocs; i += 1) {
        const status = docStatuses[String(i)] || DOC_STATUS.PENDING;
        if (status === DOC_STATUS.PREPARED) {
          preparedDocsCount += 1;
        } else if (status === DOC_STATUS.NOT_APPLICABLE) {
          naDocsCount += 1;
        } else {
          pendingDocsCount += 1;
        }
      }

      const applicableDocsCount = Math.max(0, totalDocs - naDocsCount);
      const docsPercentage =
        totalDocs === 0
          ? 0
          : applicableDocsCount === 0
            ? 100
            : Math.round((preparedDocsCount / applicableDocsCount) * 100);

      const doneStepsCount = completedSteps.length;
      const completedTotal = doneStepsCount + preparedDocsCount;
      const totalItems = totalSteps + applicableDocsCount;
      const percentage = totalItems > 0 ? Math.round((completedTotal / totalItems) * 100) : 0;
      const nextStepIndex = findNextStepIndex(completedSteps, totalSteps);

      const hasExplicitDocUpdate = Object.keys(docStatuses).some(
        (key) => Number(key) >= 0 && Number(key) < totalDocs
      );

      return {
        completedSteps,
        docStatuses,
        doneStepsCount,
        preparedDocsCount,
        pendingDocsCount,
        naDocsCount,
        applicableDocsCount,
        docsPercentage,
        completedTotal,
        totalItems,
        percentage,
        nextStepIndex,
        isStarted: doneStepsCount > 0 || hasExplicitDocUpdate,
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
        const docsMap = normalizeDocStatuses(data);
        const docsTouched = Object.keys(docsMap).length > 0;
        return (stepsCount > 0 || docsTouched) && data?.updatedAt;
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
      setDocumentStatus,
      resetSchemeProgress,
      resetAllProgress,
      getLastActiveSchemeId,
    }),
    [
      isLoaded,
      progressByScheme,
      getSchemeProgress,
      toggleStep,
      setDocumentStatus,
      resetSchemeProgress,
      resetAllProgress,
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
