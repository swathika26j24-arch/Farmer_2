import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getItem, setItem } from './storageService';
import {
  REMINDER_PRESETS,
  cancelAllLocalReminders,
  cancelLocalReminder,
  configureNotificationHandler,
  getPermissionStatus,
  requestPermission as requestNotifPermission,
  scheduleLocalReminder,
} from './remindersService';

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

  const refreshPermission = useCallback(async () => {
    const status = await getPermissionStatus();
    setPermissionStatus(status);
    return status;
  }, []);

  useEffect(() => {
    configureNotificationHandler();
    let mounted = true;
    (async () => {
      const [stored, status] = await Promise.all([
        getItem(REMINDERS_STORAGE_KEY, []),
        getPermissionStatus(),
      ]);
      if (mounted) {
        const valid = Array.isArray(stored)
          ? stored.filter((item) => item && item.id && item.scheduledFor)
          : [];
        setReminders(valid);
        setPermissionStatus(status);
        setIsLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (next) => {
    setItem(REMINDERS_STORAGE_KEY, next);
  };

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

      setReminders((prev) => {
        const next = [entry, ...prev];
        persist(next);
        return next;
      });

      return { ok: true, reminder: entry };
    },
    []
  );

  const cancelReminder = useCallback(async (reminderId) => {
    let targetNotificationId = null;
    setReminders((prev) => {
      const match = prev.find((r) => r.id === reminderId);
      if (match) {
        targetNotificationId = match.notificationId;
      }
      const next = prev.filter((r) => r.id !== reminderId);
      persist(next);
      return next;
    });
    if (targetNotificationId) {
      await cancelLocalReminder(targetNotificationId);
    }
  }, []);

  const cancelAllReminders = useCallback(async () => {
    setReminders([]);
    const [saved, cancelled] = await Promise.all([
      setItem(REMINDERS_STORAGE_KEY, []),
      cancelAllLocalReminders(),
    ]);
    return saved && cancelled;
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
