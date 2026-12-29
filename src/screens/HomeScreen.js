import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavRow, ScreenContainer } from '../components';
import { appInfo } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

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
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.iconBadge}>
            <Ionicons name="leaf" size={28} color={colors.white} />
          </View>
          <Text style={styles.title}>{t('home.welcome')}</Text>
          <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
          <Text style={styles.meta}>
            {appInfo.name} v{appInfo.version}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>{t('home.quickActionsTitle')}</Text>

        <View style={styles.card}>
          {quickLinks.map((item) => (
            <NavRow
              key={item.key}
              icon={item.icon}
              label={item.label}
              onPress={() => navigation.navigate(item.route)}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  meta: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
});

export default HomeScreen;
