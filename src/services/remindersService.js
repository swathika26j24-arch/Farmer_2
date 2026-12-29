import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const REMINDER_CHANNEL_ID = 'kisora-reminders';

export const REMINDER_TYPES = {
  DOCUMENT_PREP: 'document_prep',
  FOLLOW_UP: 'follow_up',
};

export const REMINDER_PRESETS = [
  { id: '1h', labelKey: 'reminders.presets.inOneHour', offsetMs: 60 * 60 * 1000 },
  { id: '1d', labelKey: 'reminders.presets.tomorrow', offsetMs: 24 * 60 * 60 * 1000 },
  { id: '3d', labelKey: 'reminders.presets.inThreeDays', offsetMs: 3 * 24 * 60 * 60 * 1000 },
  { id: '7d', labelKey: 'reminders.presets.inOneWeek', offsetMs: 7 * 24 * 60 * 60 * 1000 },
];

let handlerConfigured = false;

export function configureNotificationHandler() {
  if (handlerConfigured || Platform.OS === 'web') {
    return;
  }
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    handlerConfigured = true;
  } catch (error) {
    console.warn('remindersService.configureNotificationHandler failed:', error);
  }
}

export async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') {
    return;
  }
  try {
    await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
      name: 'Kisora Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });
  } catch (error) {
    console.warn('remindersService.ensureAndroidChannel failed:', error);
  }
}

export async function getPermissionStatus() {
  if (Platform.OS === 'web') {
    return 'unavailable';
  }
  try {
    const result = await Notifications.getPermissionsAsync();
    if (result?.granted) {
      return 'granted';
    }
    if (result?.canAskAgain === false || result?.status === 'denied') {
      return 'denied';
    }
    return 'undetermined';
  } catch (error) {
    console.warn('remindersService.getPermissionStatus failed:', error);
    return 'unavailable';
  }
}

export async function requestPermission() {
  if (Platform.OS === 'web') {
    return 'unavailable';
  }
  try {
    await ensureAndroidChannel();
    const existing = await Notifications.getPermissionsAsync();
    if (existing?.granted) {
      return 'granted';
    }
    if (existing?.canAskAgain === false) {
      return 'denied';
    }
    const requested = await Notifications.requestPermissionsAsync();
    if (requested?.granted) {
      return 'granted';
    }
    return 'denied';
  } catch (error) {
    console.warn('remindersService.requestPermission failed:', error);
    return 'unavailable';
  }
}

export async function scheduleLocalReminder({ title, body, triggerDate, data = {} }) {
  if (Platform.OS === 'web') {
    return { scheduled: false, reason: 'unavailable' };
  }
  try {
    await ensureAndroidChannel();
    const trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
      ...(Platform.OS === 'android' ? { channelId: REMINDER_CHANNEL_ID } : {}),
    };
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        data,
      },
      trigger,
    });
    return { scheduled: true, notificationId };
  } catch (error) {
    console.warn('remindersService.scheduleLocalReminder failed:', error);
    return { scheduled: false, reason: 'error' };
  }
}

export async function cancelLocalReminder(notificationId) {
  if (!notificationId || Platform.OS === 'web') {
    return true;
  }
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    return true;
  } catch (error) {
    console.warn('remindersService.cancelLocalReminder failed:', error);
    return false;
  }
}

export async function cancelAllLocalReminders() {
  if (Platform.OS === 'web') {
    return true;
  }
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    return true;
  } catch (error) {
    console.warn('remindersService.cancelAllLocalReminders failed:', error);
    return false;
  }
}

export async function getScheduledLocalNotificationIds() {
  if (Platform.OS === 'web') {
    return null;
  }
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    return new Set(scheduled.map((request) => request.identifier));
  } catch (error) {
    console.warn('remindersService.getScheduledLocalNotificationIds failed:', error);
    return null;
  }
}
