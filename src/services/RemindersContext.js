import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { getItem, setItem } from './storageService';
import { createReminderRecordStore } from './reminderRecordStore';
import {
  REMINDER_PRESETS,
  cancelAllLocalReminders,
  cancelLocalReminder,
  configureNotificationHandler,
  getScheduledLocalNotificationIds,
  getPermissionStatus,
  requestPermission as requestNotifPermission,
  scheduleLocalReminder,
} from './remindersService';
import { filterActiveReminderRecords } from './reminderRecordUtils';

export const REMINDERS_STORAGE_KEY = 'kisora.reminders';

const RemindersContext = createContext({
  reminders: [],
  permissionStatus: 'undetermined',
  isLoaded: false,
  refreshPermission: async () => 'undetermined',
  requestPermission: async () => 'undetermined',
  scheduleReminder: async () => ({ ok: false, reason: 'unavailable' }),
  cancelReminder: async () => {},
  cancelAllReminders: async () => {},
});

export function RemindersProvider({ children }) {
  const [reminders, setReminders] = useState([]);
  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [isLoaded, setIsLoaded] = useState(false);
  const recordStore = useRef(null);
  if (!recordStore.current) {
    recordStore.current = createReminderRecordStore({
      persist: (next) => setItem(REMINDERS_STORAGE_KEY, next),
      onChange: setReminders,
    });
  }

  const refreshPermission = useCallback(async () => {
    const status = await getPermissionStatus();
    setPermissionStatus(status);
    return status;
  }, []);

  useEffect(() => {
    configureNotificationHandler();
    let mounted = true;
    (async () => {
      const [stored, status, scheduledIds] = await Promise.all([
        getItem(REMINDERS_STORAGE_KEY, []),
        getPermissionStatus(),
        getScheduledLocalNotificationIds(),
      ]);
      if (mounted) {
        const storedRecords = Array.isArray(stored) ? stored : [];
        const valid = filterActiveReminderRecords(storedRecords, Date.now(), scheduledIds);
        recordStore.current.hydrate(valid);
        if (valid.length !== storedRecords.length) {
          await setItem(REMINDERS_STORAGE_KEY, valid);
        }
        setPermissionStatus(status);
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const requestPermission = useCallback(async () => {
    const status = await requestNotifPermission();
    setPermissionStatus(status);
    return status;
  }, []);

  const scheduleReminder = useCallback(
    async ({ schemeId, type, presetId, title, body }) => {
      const status = await requestNotifPermission();
      setPermissionStatus(status);

      if (status !== 'granted') {
        return { ok: false, reason: status };
      }

      const preset = REMINDER_PRESETS.find((p) => p.id === presetId) || REMINDER_PRESETS[1];
      const triggerDate = new Date(Date.now() + preset.offsetMs);

      const res = await scheduleLocalReminder({
        title,
        body,
        triggerDate,
        data: { schemeId, type },
      });

      if (!res.scheduled) {
        return { ok: false, reason: res.reason || 'error' };
      }

      const entry = {
        id: `rem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        notificationId: res.notificationId,
        schemeId: schemeId || null,
        type,
        title,
        body,
        presetId: preset.id,
        scheduledFor: triggerDate.toISOString(),
        createdAt: new Date().toISOString(),
      };

      const saved = await recordStore.current.update((previous) => [entry, ...previous]);
      if (!saved.ok) {
        const cancelled = await cancelLocalReminder(res.notificationId);
        return { ok: false, reason: 'storage', cleanupFailed: !cancelled };
      }

      return { ok: true, reminder: entry };
    },
    []
  );

  const cancelReminder = useCallback(async (reminderId) => {
    let found = false;
    let cancelled = false;
    const result = await recordStore.current.update(async (previous) => {
      const match = previous.find((reminder) => reminder.id === reminderId);
      if (!match) {
        return previous;
      }
      found = true;
      cancelled = await cancelLocalReminder(match.notificationId);
      return cancelled
        ? previous.filter((reminder) => reminder.id !== reminderId)
        : previous;
    });
    return result.ok && (!found || cancelled);
  }, []);

  const cancelAllReminders = useCallback(async () => {
    let cancelled = false;
    const result = await recordStore.current.update(async (previous) => {
      cancelled = await cancelAllLocalReminders();
      return cancelled ? [] : previous;
    });
    return result.ok && cancelled;
  }, []);

  const value = useMemo(
    () => ({
      reminders,
      permissionStatus,
      isLoaded,
      refreshPermission,
      requestPermission,
      scheduleReminder,
      cancelReminder,
      cancelAllReminders,
    }),
    [
      reminders,
      permissionStatus,
      isLoaded,
      refreshPermission,
      requestPermission,
      scheduleReminder,
      cancelReminder,
      cancelAllReminders,
    ]
  );

  return <RemindersContext.Provider value={value}>{children}</RemindersContext.Provider>;
}

export function useReminders() {
  return useContext(RemindersContext);
}
