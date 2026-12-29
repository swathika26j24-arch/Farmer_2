// Shared storage service
export * as storageService from './storageService';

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
