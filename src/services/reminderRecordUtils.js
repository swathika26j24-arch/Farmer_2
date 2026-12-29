export function filterActiveReminderRecords(records, nowMs = Date.now(), scheduledIds = null) {
  if (!Array.isArray(records)) {
    return [];
  }

  return records.filter((reminder) => {
    if (
      !reminder ||
      typeof reminder.id !== 'string' ||
      !reminder.id ||
      typeof reminder.notificationId !== 'string' ||
      !reminder.notificationId
    ) {
      return false;
    }

    const scheduledAt = Date.parse(reminder.scheduledFor);
    if (!Number.isFinite(scheduledAt) || scheduledAt <= nowMs) {
      return false;
    }

    return scheduledIds === null || scheduledIds.has(reminder.notificationId);
  });
}
