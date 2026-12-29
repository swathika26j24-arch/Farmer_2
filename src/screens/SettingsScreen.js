import React from 'react';
import { Alert, Linking, Pressable, StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  FilterChip,
  LanguageToggle,
  NavRow,
  ScreenContainer,
  SectionHeader,
} from '../components';
import {
  ELIGIBILITY_STORAGE_KEY,
  appInfo,
  getSchemeById,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import {
  REMINDER_TYPES,
  USER_STATE_OPTIONS,
  storageService,
  useCompareSchemes,
  useGuideProgress,
  useHistory,
  usePreferences,
  useReminders,
  useSavedSchemes,
} from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

function InfoRow({ label, value, badge = false, badgeVariant = 'wheat' }) {
  return (
    <View style={styles.row}>
      <AppText variant="h3" style={styles.rowLabel}>
        {label}
      </AppText>
      {badge ? (
        <Badge label={value} variant={badgeVariant} />
      ) : (
        <AppText variant="h3" color={colors.primary}>
          {value}
        </AppText>
      )}
    </View>
  );
}

function ToggleRow({ label, description, value, onValueChange, disabled = false }) {
  return (
    <View style={styles.row}>
      <View style={styles.toggleTextWrap}>
        <AppText variant="h3">{label}</AppText>
        {description ? (
          <AppText variant="caption" color={colors.textSecondary}>
            {description}
          </AppText>
        ) : null}
      </View>
      <Switch
        value={Boolean(value)}
        onValueChange={onValueChange}
        disabled={disabled}
        accessibilityLabel={label}
        accessibilityHint={description}
        accessibilityState={{ checked: Boolean(value), disabled }}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.white}
      />
    </View>
  );
}

function formatDate(iso, language) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function SettingsScreen({ navigation }) {
  const { t, language } = useTranslation();
  const {
    onboardingCompleted,
    settings,
    updateSetting,
    resetSettings,
    replayOnboarding,
  } = usePreferences();
  const { savedIds, clearSaved } = useSavedSchemes();
  const { history, clearHistory } = useHistory();
  const { compareIds, clearCompare } = useCompareSchemes();
  const { progressByScheme, resetAllProgress } = useGuideProgress();
  const {
    reminders,
    permissionStatus,
    requestPermission,
    cancelReminder,
    cancelAllReminders,
  } = useReminders();

  const guideCount = Object.keys(progressByScheme || {}).length;

  const confirmDestructive = (title, body, onConfirm, confirmLabel) => {
    Alert.alert(title, body, [
      { text: t('saved.cancel'), style: 'cancel' },
      {
        text: confirmLabel || t('settings.confirmAction'),
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  };

  const permissionBadgeLabel =
    permissionStatus === 'granted'
      ? t('reminders.statusGranted')
      : permissionStatus === 'denied'
        ? t('reminders.statusDenied')
        : permissionStatus === 'unavailable'
          ? t('reminders.statusUnavailable')
          : t('reminders.statusUndetermined');

  const permissionBadgeVariant =
    permissionStatus === 'granted'
      ? 'wheat'
      : permissionStatus === 'denied'
        ? 'soft'
        : 'outline';

  const handleOpenSettings = async () => {
    try {
      await Linking.openSettings();
    } catch {
      Alert.alert(t('errors.settingsOpenTitle'), t('errors.settingsOpenMessage'));
    }
  };

  const handleResetAllLocalData = () => {
    confirmDestructive(
      t('settings.resetAllConfirmTitle'),
      t('settings.resetAllConfirmBody'),
      async () => {
        try {
          const results = await Promise.all([
            clearSaved(),
            clearHistory(),
            clearCompare(),
            resetAllProgress(),
            cancelAllReminders(),
            storageService.removeItem(ELIGIBILITY_STORAGE_KEY),
            resetSettings(),
          ]);
          if (results.every(Boolean)) {
            Alert.alert(t('settings.resetDoneTitle'), t('settings.resetDoneBody'));
          } else {
            Alert.alert(t('settings.resetFailedTitle'), t('settings.resetFailedBody'));
          }
        } catch {
          Alert.alert(t('settings.resetFailedTitle'), t('settings.resetFailedBody'));
        }
      },
      t('settings.resetAllLabel')
    );
  };

  const handleCancelReminder = async (reminderId) => {
    const cancelled = await cancelReminder(reminderId);
    if (!cancelled) {
      Alert.alert(t('reminders.cancelErrorTitle'), t('reminders.cancelError'));
    }
  };

  const handleCancelAllReminders = async () => {
    const cancelled = await cancelAllReminders();
    if (!cancelled) {
      Alert.alert(t('reminders.cancelErrorTitle'), t('reminders.cancelError'));
    }
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('settings.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('settings.subtitle')}
      </AppText>

      {/* Language & Preferred State */}
      <SectionHeader title={t('settings.generalSection')} />
      <Card padding="none" style={styles.card}>
        <View style={styles.row}>
          <AppText variant="h3">{t('settings.languageLabel')}</AppText>
          <LanguageToggle compact />
        </View>
        <Divider />
        <View style={styles.stateBlock}>
          <AppText variant="h3" style={styles.stateTitle}>
            {t('settings.preferredStateLabel')}
          </AppText>
          <View style={styles.chipsWrap}>
            {USER_STATE_OPTIONS.map((opt) => (
              <FilterChip
                key={opt.id}
                label={t(opt.labelKey)}
                active={settings?.preferredState === opt.id}
                onPress={() => updateSetting('preferredState', opt.id)}
              />
            ))}
          </View>
        </View>
      </Card>

      {/* Notification Preferences & Scheduled Reminders */}
      <SectionHeader
        title={t('settings.notificationsSection')}
        actionLabel={reminders.length > 0 ? t('reminders.cancelAllButton') : undefined}
        onActionPress={
          reminders.length > 0
            ? () =>
                confirmDestructive(
                  t('reminders.cancelConfirmTitle'),
                  t('reminders.cancelConfirmBody'),
                  handleCancelAllReminders,
                  t('reminders.cancelAllButton')
                )
            : undefined
        }
      />
      <Card padding="none" style={styles.card}>
        <InfoRow
          label={t('reminders.permissionLabel')}
          value={permissionBadgeLabel}
          badge
          badgeVariant={permissionBadgeVariant}
        />
        {permissionStatus === 'denied' ? (
          <View style={styles.permissionBox}>
            <AppText variant="caption" color={colors.soilBrown}>
              {t('reminders.permissionDeniedBody')}
            </AppText>
            <Button
              title={t('reminders.openSettings')}
              variant="outline"
              size="sm"
              rightIcon="open-outline"
              onPress={handleOpenSettings}
            />
          </View>
        ) : permissionStatus === 'undetermined' ? (
          <View style={styles.permissionBox}>
            <Button
              title={t('reminders.enableNotifications')}
              variant="secondary"
              size="sm"
              leftIcon="notifications-outline"
              onPress={requestPermission}
            />
          </View>
        ) : null}

        <Divider />
        <ToggleRow
          label={t('settings.notificationsEnabledLabel')}
          value={settings?.notificationsEnabled}
          onValueChange={(val) => updateSetting('notificationsEnabled', val)}
        />
        <Divider />
        <ToggleRow
          label={t('settings.docRemindersLabel')}
          value={settings?.docRemindersEnabled}
          disabled={!settings?.notificationsEnabled}
          onValueChange={(val) => updateSetting('docRemindersEnabled', val)}
        />
        <Divider />
        <ToggleRow
          label={t('settings.followUpRemindersLabel')}
          value={settings?.followUpRemindersEnabled}
          disabled={!settings?.notificationsEnabled}
          onValueChange={(val) => updateSetting('followUpRemindersEnabled', val)}
        />
        <Divider />

        {reminders.length === 0 ? (
          <View style={styles.emptyReminders}>
            <AppText variant="caption" color={colors.textSecondary}>
              {t('reminders.emptyMessage')}
            </AppText>
          </View>
        ) : (
          reminders.map((rem, idx) => {
            const scheme = rem.schemeId ? getSchemeById(rem.schemeId) : null;
            const schemeName = scheme ? getSchemeText(scheme, 'title', language) : rem.title;
            const typeText =
              rem.type === REMINDER_TYPES.DOCUMENT_PREP
                ? t('reminders.typeDocPrep')
                : t('reminders.typeFollowUp');

            return (
              <View key={rem.id}>
                {idx > 0 ? <Divider /> : null}
                <View style={styles.remRow}>
                  <View style={styles.remTextWrap}>
                    <Badge label={typeText} variant="cream" />
                    <AppText variant="h3" numberOfLines={1} style={styles.remTitle}>
                      {schemeName}
                    </AppText>
                    <AppText variant="caption" color={colors.textSecondary}>
                      {formatDate(rem.scheduledFor, language)}
                    </AppText>
                  </View>
                  <Pressable
                    onPress={() => handleCancelReminder(rem.id)}
                    hitSlop={8}
                    style={styles.cancelIconBtn}
                    accessibilityRole="button"
                    accessibilityLabel={t('reminders.cancelButton')}
                  >
                    <Ionicons name="close-circle-outline" size={22} color={colors.primary} />
                  </Pressable>
                </View>
              </View>
            );
          })
        )}
      </Card>

      {/* Accessibility Options */}
      <SectionHeader title={t('settings.accessibilitySection')} />
      <Card padding="none" style={styles.card}>
        <ToggleRow
          label={t('settings.largeTextLabel')}
          description={t('settings.largeTextDesc')}
          value={settings?.largeText}
          onValueChange={(val) => updateSetting('largeText', val)}
        />
        <Divider />
        <ToggleRow
          label={t('settings.highContrastLabel')}
          description={t('settings.highContrastDesc')}
          value={settings?.highContrast}
          onValueChange={(val) => updateSetting('highContrast', val)}
        />
        <Divider />
        <ToggleRow
          label={t('settings.reduceMotionLabel')}
          description={t('settings.reduceMotionDesc')}
          value={settings?.reduceMotion}
          onValueChange={(val) => updateSetting('reduceMotion', val)}
        />
      </Card>

      {/* Local Data Controls (All Destructive Actions Confirmed) */}
      <SectionHeader title={t('settings.localDataSection')} />
      <Card padding="none" style={styles.card}>
        <NavRow
          icon="bookmark-outline"
          label={t('settings.clearSavedLabel')}
          description={`${savedIds.length}`}
          onPress={() =>
            confirmDestructive(
              t('saved.clearConfirmTitle'),
              t('saved.clearConfirmBody'),
              clearSaved,
              t('saved.clearAll')
            )
          }
        />
        <NavRow
          icon="time-outline"
          label={t('settings.clearHistoryLabel')}
          description={`${history.length}`}
          onPress={() =>
            confirmDestructive(
              t('history.clearConfirmTitle'),
              t('history.clearConfirmBody'),
              clearHistory,
              t('history.clearAll')
            )
          }
        />
        <NavRow
          icon="git-compare-outline"
          label={t('settings.clearCompareLabel')}
          description={`${compareIds.length}`}
          onPress={() =>
            confirmDestructive(
              t('settings.clearCompareConfirmTitle'),
              t('settings.clearCompareConfirmBody'),
              clearCompare,
              t('settings.confirmAction')
            )
          }
        />
        <NavRow
          icon="book-outline"
          label={t('settings.resetGuideLabel')}
          description={`${guideCount}`}
          showDivider={false}
          onPress={() =>
            confirmDestructive(
              t('settings.resetGuideConfirmTitle'),
              t('settings.resetGuideConfirmBody'),
              resetAllProgress,
              t('settings.confirmAction')
            )
          }
        />
      </Card>

      <Button
        title={t('settings.resetAllLabel')}
        variant="outline"
        leftIcon="trash-outline"
        onPress={handleResetAllLocalData}
        style={styles.resetAllBtn}
      />

      {/* App Info & Support */}
      <Card padding="none" style={styles.card}>
        <InfoRow label={t('settings.storageStatusLabel')} value={t('settings.ready')} badge />
        <Divider />
        <InfoRow
          label={t('settings.onboardingStatusLabel')}
          value={onboardingCompleted ? t('settings.onboardingDone') : t('settings.ready')}
          badge
        />
        <Divider />
        <InfoRow label={t('settings.versionLabel')} value={appInfo.version} />
        <Divider />
        <NavRow
          icon="help-circle-outline"
          label={t('settings.openHelp')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </Card>

      <Button
        title={t('settings.replayOnboarding')}
        variant="secondary"
        leftIcon="refresh-outline"
        onPress={() =>
          confirmDestructive(
            t('settings.replayConfirmTitle'),
            t('settings.replayConfirmBody'),
            replayOnboarding,
            t('settings.replayOnboarding')
          )
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  rowLabel: {
    flex: 1,
  },
  toggleTextWrap: {
    flex: 1,
    gap: 2,
  },
  stateBlock: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  stateTitle: {
    marginBottom: 2,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  permissionBox: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  emptyReminders: {
    padding: spacing.md,
    alignItems: 'center',
  },
  remRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  remTextWrap: {
    flex: 1,
    gap: 4,
  },
  remTitle: {
    marginTop: 2,
  },
  cancelIconBtn: {
    padding: spacing.xs,
  },
  resetAllBtn: {
    marginBottom: spacing.lg,
  },
});

export default SettingsScreen;
