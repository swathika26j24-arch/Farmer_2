// Core modular services (all 9 domains + preferences)
export * as storageService from './storageService';
export * as schemesService from './schemesService';
export * as searchService from './searchService';
export * as filtersService from './filtersService';
export * as bookmarksService from './bookmarksService';
export * as comparisonService from './comparisonService';
export * as historyService from './historyService';
export * as translationsService from './translationsService';
export * as remindersService from './remindersService';
export * as preferencesService from './preferencesService';
export * as offlineCacheService from './offlineCacheService';

// Preferences & Settings Context
export {
  DEFAULT_USER_SETTINGS,
  USER_STATE_OPTIONS,
} from './preferencesService';
export { PreferencesProvider, usePreferences } from './PreferencesContext';

// Bookmarks Context
export {
  SAVED_SCHEMES_KEY,
  SavedSchemesProvider,
  dedupeSchemeIds,
  useSavedSchemes,
} from './SavedSchemesContext';

// Comparison Context
export {
  CompareSchemesProvider,
  MAX_COMPARE_SCHEMES,
  useCompareSchemes,
} from './CompareSchemesContext';

// Guide & Document Checklist Context
export {
  DOC_STATUS,
  GuideProgressProvider,
  useGuideProgress,
} from './GuideProgressContext';

// Activity History Context
export {
  HISTORY_STORAGE_KEY,
  HISTORY_TYPES,
  HistoryProvider,
  useHistory,
} from './HistoryContext';

// Local Reminders Context
export {
  REMINDER_PRESETS,
  REMINDER_TYPES,
} from './remindersService';
export {
  REMINDERS_STORAGE_KEY,
  RemindersProvider,
  useReminders,
} from './RemindersContext';

// Offline Schemes Cache Context
export {
  DATA_ORIGIN,
  SCHEMES_CACHE_KEY,
  getSchemeDataOrigin,
} from './offlineCacheService';
export { OfflineDataProvider, useOfflineData } from './OfflineDataContext';
