import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function ProfileScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Text style={styles.title}>{t('profile.title')}</Text>
      <Text style={styles.subtitle}>{t('profile.subtitle')}</Text>

      <Text style={styles.sectionTitle}>{t('profile.menuTitle')}</Text>
      <View style={styles.card}>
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
          icon="settings-outline"
          label={t('profile.settings')}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
        />
        <NavRow
          icon="help-circle-outline"
          label={t('profile.help')}
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textSecondary,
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

export default ProfileScreen;
