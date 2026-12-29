import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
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
import { ROUTES } from '../navigation/routes';
import {
  USER_STATE_OPTIONS,
  useCompareSchemes,
  useHistory,
  usePreferences,
  useReminders,
  useSavedSchemes,
} from '../services';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing } from '../theme';

export function ProfileScreen({ navigation }) {
  const { t, language } = useTranslation();
  const { settings } = usePreferences();
  const { savedIds } = useSavedSchemes();
  const { history } = useHistory();
  const { compareIds, maxCount } = useCompareSchemes();
  const { reminders } = useReminders();

  const preferredStateOpt =
    USER_STATE_OPTIONS.find((opt) => opt.id === settings?.preferredState) ||
    USER_STATE_OPTIONS[0];

  const stats = [
    {
      key: 'saved',
      label: t('profile.statsSaved'),
      value: String(savedIds.length),
      icon: 'bookmark-outline',
      onPress: () => navigation.navigate(ROUTES.SAVED),
    },
    {
      key: 'history',
      label: t('profile.statsHistory'),
      value: String(history.length),
      icon: 'time-outline',
      onPress: () => navigation.navigate(ROUTES.HISTORY),
    },
    {
      key: 'compare',
      label: t('profile.statsCompare'),
      value: `${compareIds.length}/${maxCount}`,
      icon: 'git-compare-outline',
      onPress: () => navigation.navigate(ROUTES.COMPARE),
    },
    {
      key: 'reminders',
      label: t('profile.statsReminders'),
      value: String(reminders.length),
      icon: 'notifications-outline',
      onPress: () => navigation.navigate(ROUTES.SETTINGS),
    },
  ];

  return (
    <ScreenContainer scrollable>
      {/* Profile Hero Card */}
      <Card variant="accent" padding="lg" style={styles.heroCard}>
        <View style={styles.heroTop}>
          <IconBadge name="person" variant="wheat" size="lg" round />
          <View style={styles.heroText}>
            <AppText variant="h1" color={colors.white}>
              {t('profile.farmerGreeting')}
            </AppText>
            <AppText variant="caption" color={colors.harvestCream} style={styles.heroSub}>
              {t('profile.subtitle')}
            </AppText>
          </View>
        </View>
        <View style={styles.badgesRow}>
          <Badge
            label={`${t('profile.preferredStateLabel')}: ${t(preferredStateOpt.labelKey)}`}
            variant="wheat"
            icon="location-outline"
          />
          <Badge
            label={`${t('profile.activeLanguageLabel')}: ${language === 'ta' ? 'தமிழ்' : 'English'}`}
            variant="cream"
            icon="language-outline"
          />
        </View>
        <Button
          title={t('profile.settings')}
          variant="secondary"
          size="sm"
          leftIcon="settings-outline"
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
          fullWidth={false}
          style={styles.settingsBtn}
        />
      </Card>

      {/* Live Summary Stats */}
      <View style={styles.statsGrid}>
        {stats.map((stat) => (
          <Pressable
            key={stat.key}
            onPress={stat.onPress}
            style={({ pressed }) => [styles.statTile, pressed && styles.statPressed]}
          >
            <IconBadge name={stat.icon} variant="cream" size="sm" round />
            <AppText variant="h2" color={colors.primary} style={styles.statValue}>
              {stat.value}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
              {stat.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* Quick Navigation Menu */}
      <SectionHeader title={t('profile.menuTitle')} />
      <Card padding="none">
        <NavRow
          icon="bookmark-outline"
          label={t('profile.saved')}
          onPress={() => navigation.navigate(ROUTES.SAVED)}
        />
        <NavRow
          icon="time-outline"
          label={t('profile.history')}
          onPress={() => navigation.navigate(ROUTES.HISTORY)}
        />
        <NavRow
          icon="git-compare-outline"
          label={t('profile.compare')}
          onPress={() => navigation.navigate(ROUTES.COMPARE)}
        />
        <NavRow
          icon="book-outline"
          label={t('profile.guide')}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
        <NavRow
          icon="settings-outline"
          label={t('profile.settings')}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
        />
        <NavRow
          icon="help-circle-outline"
          label={t('profile.help')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginBottom: spacing.md,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  heroText: {
    flex: 1,
    gap: 2,
  },
  heroSub: {
    opacity: 0.92,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    marginBottom: spacing.md,
  },
  settingsBtn: {
    alignSelf: 'flex-start',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statTile: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    gap: 4,
    ...shadows.sm,
  },
  statPressed: {
    backgroundColor: colors.secondarySoft,
  },
  statValue: {
    marginTop: 2,
  },
});

export default ProfileScreen;
