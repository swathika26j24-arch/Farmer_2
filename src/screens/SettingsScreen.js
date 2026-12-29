import React from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  LanguageToggle,
  NavRow,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { appInfo, getSchemeById, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { REMINDER_TYPES, usePreferences, useReminders } from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

function InfoRow({ label, value, badge = false, badgeVariant = 'wheat' }) {
  return (
    <View style={styles.row}>
      <AppText variant="h3">{label}</AppText>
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
  const { onboardingCompleted, replayOnboarding } = usePreferences();
  const {
    reminders,
    permissionStatus,
    requestPermission,
    cancelReminder,
    cancelAllReminders,
  } = useReminders();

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

  const handleCancelAll = () => {
    Alert.alert(
      t('reminders.cancelConfirmTitle'),
      t('reminders.cancelConfirmBody'),
      [
        { text: t('saved.cancel'), style: 'cancel' },
        {
          text: t('reminders.cancelAllButton'),
          style: 'destructive',
          onPress: cancelAllReminders,
        },
      ]
    );
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('settings.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('settings.subtitle')}
      </AppText>

      <Card padding="none" style={styles.card}>
        <View style={styles.row}>
          <AppText variant="h3">{t('settings.languageLabel')}</AppText>
          <LanguageToggle compact />
        </View>
        <Divider />
        <InfoRow label={t('settings.storageStatusLabel')} value={t('settings.ready')} badge />
        <Divider />
        <InfoRow
          label={t('settings.onboardingStatusLabel')}
          value={onboardingCompleted ? t('settings.onboardingDone') : t('settings.ready')}
          badge
        />
        <Divider />
        <InfoRow label={t('settings.versionLabel')} value={appInfo.version} />
      </Card>

      {/* Reminders & Notification Permissions */}
      <SectionHeader
        title={t('reminders.sectionTitle')}
        actionLabel={reminders.length > 0 ? t('reminders.cancelAllButton') : undefined}
        onActionPress={reminders.length > 0 ? handleCancelAll : undefined}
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
              onPress={() => Linking.openSettings()}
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
                    onPress={() => cancelReminder(rem.id)}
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

      <Card padding="none" style={styles.card}>
        <NavRow
          icon="help-circle-outline"
          label={t('settings.openHelp')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </Card>

      <Button
        title={t('settings.replayOnboarding')}
        variant="outline"
        leftIcon="refresh-outline"
        onPress={replayOnboarding}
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
});

export default SettingsScreen;
