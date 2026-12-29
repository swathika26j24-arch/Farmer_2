import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  IconBadge,
  NavRow,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { appInfo } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  const { t } = useTranslation();

  const quickLinks = [
    { key: 'schemes', icon: 'document-text-outline', label: t('home.openSchemes'), route: ROUTES.SCHEMES },
    { key: 'eligibility', icon: 'checkmark-circle-outline', label: t('home.openEligibility'), route: ROUTES.ELIGIBILITY },
    { key: 'compare', icon: 'git-compare-outline', label: t('home.openCompare'), route: ROUTES.COMPARE },
    { key: 'guide', icon: 'book-outline', label: t('home.openGuide'), route: ROUTES.GUIDE },
    { key: 'saved', icon: 'bookmark-outline', label: t('home.openSaved'), route: ROUTES.SAVED },
    { key: 'history', icon: 'time-outline', label: t('home.openHistory'), route: ROUTES.HISTORY },
    { key: 'profile', icon: 'person-outline', label: t('home.openProfile'), route: ROUTES.PROFILE },
    { key: 'settings', icon: 'settings-outline', label: t('home.openSettings'), route: ROUTES.SETTINGS },
    { key: 'help', icon: 'help-circle-outline', label: t('home.openHelp'), route: ROUTES.HELP },
  ];

  return (
    <ScreenContainer scrollable>
      <Card variant="accent" padding="lg" style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <IconBadge name="leaf" variant="wheat" size="md" />
          <Badge label={`${appInfo.name} v${appInfo.version}`} variant="wheat" />
        </View>
        <AppText variant="h1" color={colors.white} style={styles.heroTitle}>
          {t('home.welcome')}
        </AppText>
        <AppText variant="body" color={colors.harvestCream} style={styles.heroSubtitle}>
          {t('home.subtitle')}
        </AppText>
        <View style={styles.heroActions}>
          <Button
            title={t('home.openSchemes')}
            variant="secondary"
            size="sm"
            rightIcon="arrow-forward"
            onPress={() => navigation.navigate(ROUTES.SCHEMES)}
            fullWidth={false}
          />
        </View>
      </Card>

      <SectionHeader title={t('home.quickActionsTitle')} />

      <Card padding="none">
        {quickLinks.map((item, index) => (
          <NavRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            showDivider={index < quickLinks.length - 1}
            onPress={() => navigation.navigate(item.route)}
          />
        ))}
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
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
  heroSubtitle: {
    marginBottom: spacing.md,
  },
  heroActions: {
    flexDirection: 'row',
  },
});

export default HomeScreen;
