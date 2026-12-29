import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { appInfo } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function AboutScreen({ navigation }) {
  const { t } = useTranslation();

  const features = [
    { key: 'discover', icon: 'search-outline', text: t('about.features.discover') },
    { key: 'eligibility', icon: 'checkmark-circle-outline', text: t('about.features.eligibility') },
    { key: 'compare', icon: 'git-compare-outline', text: t('about.features.compare') },
    { key: 'guide', icon: 'book-outline', text: t('about.features.guide') },
  ];

  return (
    <ScreenContainer scrollable>
      {/* Hero Card */}
      <Card variant="accent" padding="lg" style={styles.card}>
        <View style={styles.heroHeader}>
          <IconBadge name="leaf" variant="wheat" size="md" round />
          <Badge label={`v${appInfo.version}`} variant="wheat" />
        </View>
        <AppText variant="h1" color={colors.white} style={styles.heroTitle}>
          {t('about.title')}
        </AppText>
        <AppText variant="bodySmall" color={colors.harvestCream}>
          {t('about.subtitle')}
        </AppText>
      </Card>

      {/* Non-Government Disclaimer */}
      <Card variant="cream" padding="lg" style={styles.card}>
        <View style={styles.rowHeader}>
          <Ionicons name="shield-outline" size={20} color={colors.primary} />
          <AppText variant="h3" color={colors.primary} style={styles.flexText}>
            {t('about.disclaimerTitle')}
          </AppText>
        </View>
        <AppText variant="bodySmall" color={colors.soilBrown}>
          {t('about.disclaimerBody')}
        </AppText>
      </Card>

      {/* Features */}
      <SectionHeader title={t('about.missionTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <View style={styles.list}>
          {features.map((item) => (
            <View key={item.key} style={styles.featureRow}>
              <IconBadge name={item.icon} variant="cream" size="sm" />
              <AppText variant="bodySmall" color={colors.soilBrown} style={styles.flexText}>
                {item.text}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      {/* Sample Data Notice */}
      <SectionHeader title={t('about.dataTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <AppText variant="bodySmall" color={colors.soilBrown}>
          {t('about.dataBody')}
        </AppText>
      </Card>

      <View style={styles.actions}>
        <Button
          title={t('about.openPrivacy')}
          variant="primary"
          leftIcon="lock-closed-outline"
          onPress={() => navigation.navigate(ROUTES.PRIVACY)}
        />
        <Button
          title={t('about.openHelp')}
          variant="outline"
          leftIcon="help-circle-outline"
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  heroTitle: {
    marginBottom: spacing.xs,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs + 2,
  },
  flexText: {
    flex: 1,
  },
  list: {
    gap: spacing.sm + 4,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  actions: {
    gap: spacing.sm,
  },
});

export default AboutScreen;
