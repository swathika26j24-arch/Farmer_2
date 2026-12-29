import React, { useState } from 'react';
import { Alert, Linking, Modal, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { REMINDER_PRESETS, REMINDER_TYPES } from '../services/remindersService';
import { usePreferences } from '../services/PreferencesContext';
import { useReminders } from '../services/RemindersContext';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';
import { Divider } from './Divider';
import { FilterChip } from './FilterChip';

export function ReminderModal({
  visible,
  onClose,
  schemeId,
  schemeTitle,
  defaultType = REMINDER_TYPES.DOCUMENT_PREP,
  onScheduled,
}) {
  const { t } = useTranslation();
  const { settings } = usePreferences();
  const { permissionStatus, scheduleReminder } = useReminders();
  const [type, setType] = useState(defaultType);
  const [presetId, setPresetId] = useState('1d');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null); // { kind: 'denied' | 'unavailable' | 'error' | 'success' }

  const handleClose = () => {
    setFeedback(null);
    if (onClose) {
      onClose();
    }
  };

  const handleOpenSettings = async () => {
    try {
      await Linking.openSettings();
    } catch {
      Alert.alert(t('errors.settingsOpenTitle'), t('errors.settingsOpenMessage'));
    }
  };

  const handleSchedule = async () => {
    setSubmitting(true);
    setFeedback(null);

    const isDocPrep = type === REMINDER_TYPES.DOCUMENT_PREP;
    const notifTitle = isDocPrep
      ? t('reminders.notifDocTitle')
      : t('reminders.notifFollowUpTitle');
    const notifBody = isDocPrep
      ? t('reminders.notifDocBody', { scheme: schemeTitle || t('app.name') })
      : t('reminders.notifFollowUpBody', { scheme: schemeTitle || t('app.name') });

    const res = await scheduleReminder({
      schemeId,
      type,
      presetId,
      title: notifTitle,
      body: notifBody,
    });

    setSubmitting(false);

    if (res.ok) {
      if (onScheduled) {
        onScheduled(res.reminder);
      }
      handleClose();
      return;
    }

    if (res.reason === 'denied') {
      setFeedback({ kind: 'denied' });
    } else if (res.reason === 'unavailable') {
      setFeedback({ kind: 'unavailable' });
    } else {
      setFeedback({ kind: 'error' });
    }
  };

  const isDenied = permissionStatus === 'denied' || feedback?.kind === 'denied';
  const remindersDisabledInSettings = settings?.notificationsEnabled === false;
  const typeDisabledInSettings =
    !remindersDisabledInSettings &&
    ((type === REMINDER_TYPES.DOCUMENT_PREP && settings?.docRemindersEnabled === false) ||
      (type === REMINDER_TYPES.FOLLOW_UP && settings?.followUpRemindersEnabled === false));
  const scheduleDisabled = remindersDisabledInSettings || typeDisabledInSettings;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <Pressable accessible={false} style={styles.backdrop} onPress={handleClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <AppText variant="h2">{t('reminders.modalTitle')}</AppText>
            <Pressable
              onPress={handleClose}
              hitSlop={10}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel={t('common.close')}
            >
              <Ionicons name="close" size={22} color={colors.soilBrown} />
            </Pressable>
          </View>
          <Divider />

          <View style={styles.body}>
            {schemeTitle ? (
              <AppText variant="bodySmall" color={colors.textSecondary} style={styles.schemeName}>
                {schemeTitle}
              </AppText>
            ) : null}

            {/* Permission Denied / Disabled in Settings / Unavailable Notice */}
            {remindersDisabledInSettings ? (
              <Card variant="cream" padding="sm" style={styles.noticeCard}>
                <View style={styles.noticeHeader}>
                  <Ionicons name="notifications-off-outline" size={18} color={colors.primary} />
                  <AppText variant="label" color={colors.primary}>
                    {t('reminders.disabledInSettingsTitle')}
                  </AppText>
                </View>
                <AppText variant="caption" color={colors.soilBrown}>
                  {t('reminders.disabledInSettingsBody')}
                </AppText>
              </Card>
            ) : typeDisabledInSettings ? (
              <Card variant="cream" padding="sm" style={styles.noticeCard}>
                <AppText variant="caption" color={colors.soilBrown}>
                  {t('reminders.typeDisabledInSettingsBody')}
                </AppText>
              </Card>
            ) : isDenied ? (
              <Card variant="cream" padding="md" style={styles.noticeCard}>
                <View style={styles.noticeHeader}>
                  <Ionicons name="notifications-off-outline" size={18} color={colors.primary} />
                  <AppText variant="label" color={colors.primary}>
                    {t('reminders.permissionDeniedTitle')}
                  </AppText>
                </View>
                <AppText variant="caption" color={colors.soilBrown}>
                  {t('reminders.permissionDeniedBody')}
                </AppText>
                <Button
                  title={t('reminders.openSettings')}
                  variant="outline"
                  size="sm"
                  rightIcon="open-outline"
                  onPress={handleOpenSettings}
                  style={styles.settingsBtn}
                />
              </Card>
            ) : feedback?.kind === 'unavailable' ? (
              <Card variant="cream" padding="sm" style={styles.noticeCard}>
                <AppText variant="caption" color={colors.soilBrown}>
                  {t('reminders.unavailableMessage')}
                </AppText>
              </Card>
            ) : feedback?.kind === 'error' ? (
              <Card variant="cream" padding="sm" style={styles.noticeCard}>
                <AppText variant="caption" color={colors.primary}>
                  {t('reminders.scheduleError')}
                </AppText>
              </Card>
            ) : (
              <AppText variant="caption" color={colors.textSecondary} style={styles.optionalNote}>
                {t('reminders.optionalHint')}
              </AppText>
            )}

            {/* Reminder Type */}
            <AppText variant="label" color={colors.soilBrown} style={styles.sectionLabel}>
              {t('reminders.typeLabel')}
            </AppText>
            <View style={styles.chipWrap}>
              <FilterChip
                label={t('reminders.typeDocPrep')}
                icon="document-text-outline"
                active={type === REMINDER_TYPES.DOCUMENT_PREP}
                onPress={() => setType(REMINDER_TYPES.DOCUMENT_PREP)}
              />
              <FilterChip
                label={t('reminders.typeFollowUp')}
                icon="alarm-outline"
                active={type === REMINDER_TYPES.FOLLOW_UP}
                onPress={() => setType(REMINDER_TYPES.FOLLOW_UP)}
              />
            </View>

            {/* Timeframe */}
            <AppText variant="label" color={colors.soilBrown} style={styles.sectionLabel}>
              {t('reminders.whenLabel')}
            </AppText>
            <View style={styles.chipWrap}>
              {REMINDER_PRESETS.map((preset) => (
                <FilterChip
                  key={preset.id}
                  label={t(preset.labelKey)}
                  active={presetId === preset.id}
                  onPress={() => setPresetId(preset.id)}
                />
              ))}
            </View>
          </View>

          <Divider />
          <View style={styles.footer}>
            <Button
              title={t('common.close')}
              variant="outline"
              onPress={handleClose}
              fullWidth={false}
              style={styles.cancelBtn}
            />
            <Button
              title={t('reminders.scheduleButton')}
              variant="primary"
              leftIcon="notifications-outline"
              loading={submitting}
              disabled={scheduleDisabled}
              onPress={handleSchedule}
              fullWidth={false}
              style={styles.scheduleBtn}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(73, 49, 43, 0.45)',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingBottom: spacing.lg,
    ...shadows.md,
  },
  handle: {
    width: 42,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  closeBtn: {
    padding: spacing.xs,
  },
  body: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  schemeName: {
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  optionalNote: {
    marginBottom: spacing.md,
  },
  noticeCard: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  settingsBtn: {
    marginTop: spacing.xs,
  },
  sectionLabel: {
    marginBottom: spacing.sm,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  cancelBtn: {
    flex: 1,
  },
  scheduleBtn: {
    flex: 2,
  },
});

export default ReminderModal;
