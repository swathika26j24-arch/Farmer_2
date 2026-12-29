import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function PrivacyScreen({ navigation }) {
  const { t } = useTranslation();

  const storedItems = [
    { key: 'prefs', icon: 'options-outline', text: t('privacy.storedItems.prefs') },
    { key: 'schemes', icon: 'bookmark-outline', text: t('privacy.storedItems.schemes') },
    { key: 'cache', icon: 'cloud-offline-outline', text: t('privacy.storedItems.cache') },
    { key: 'progress', icon: 'checkbox-outline', text: t('privacy.storedItems.progress') },
    { key: 'history', icon: 'time-outline', text: t('privacy.storedItems.history') },
  ];

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('privacy.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('privacy.subtitle')}
      </AppText>

      {/* Local-First Summary */}
      <Card variant="accent" padding="lg" style={styles.card}>
        <View style={styles.rowHeader}>
          <IconBadge name="lock-closed" variant="wheat" size="sm" round />
          <AppText variant="h2" color={colors.white} style={styles.flexText}>
            {t('privacy.summaryTitle')}
          </AppText>
        </View>
        <AppText variant="bodySmall" color={colors.harvestCream}>
          {t('privacy.summaryBody')}
        </AppText>
      </Card>

      {/* What Is Stored Locally */}
      <SectionHeader title={t('privacy.storedTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <View style={styles.list}>
          {storedItems.map((item) => (
            <View key={item.key} style={styles.itemRow}>
              <IconBadge name={item.icon} variant="cream" size="sm" />
              <AppText variant="bodySmall" color={colors.soilBrown} style={styles.flexText}>
                {item.text}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="caption" color={colors.soilBrown} style={styles.storageNote}>
          {t('privacy.storageSecurityBody')}
        </AppText>
      </Card>

      {/* Permissions */}
      <SectionHeader title={t('privacy.permissionsTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <AppText variant="bodySmall" color={colors.soilBrown}>
          {t('privacy.permissionsBody')}
        </AppText>
      </Card>

      {/* External Links */}
      <SectionHeader title={t('privacy.externalTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <AppText variant="bodySmall" color={colors.soilBrown}>
          {t('privacy.externalBody')}
        </AppText>
      </Card>

      {/* Non-Government Notice */}
      <Card variant="cream" padding="md" style={styles.card}>
        <View style={styles.rowHeader}>
          <Ionicons name="shield-outline" size={18} color={colors.primary} />
          <AppText variant="h3" color={colors.primary} style={styles.flexText}>
            {t('privacy.nonGovTitle')}
          </AppText>
        </View>
        <AppText variant="caption" color={colors.soilBrown}>
          {t('privacy.nonGovBody')}
        </AppText>
      </Card>

      <Button
        title={t('privacy.manageData')}
        variant="primary"
        leftIcon="settings-outline"
        onPress={() => navigation.navigate(ROUTES.SETTINGS)}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.md,
  },
  card: {
    marginBottom: spacing.lg,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  flexText: {
    flex: 1,
  },
  list: {
    gap: spacing.sm + 4,
  },
  storageNote: {
    marginTop: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
});

export default PrivacyScreen;
