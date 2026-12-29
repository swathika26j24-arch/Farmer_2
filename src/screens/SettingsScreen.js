import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  LanguageToggle,
  NavRow,
  ScreenContainer,
} from '../components';
import { appInfo } from '../data';
import { ROUTES } from '../navigation/routes';
import { usePreferences } from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

function InfoRow({ label, value, badge = false }) {
  return (
    <View style={styles.row}>
      <AppText variant="h3">{label}</AppText>
      {badge ? (
        <Badge label={value} variant="wheat" />
      ) : (
        <AppText variant="h3" color={colors.primary}>
          {value}
        </AppText>
      )}
    </View>
  );
}

export function SettingsScreen({ navigation }) {
  const { t } = useTranslation();
  const { onboardingCompleted, replayOnboarding } = usePreferences();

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
});

export default SettingsScreen;
