import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function GuideScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Text style={styles.title}>{t('guide.title')}</Text>
      <Text style={styles.subtitle}>{t('guide.subtitle')}</Text>

      <View style={styles.card}>
        <NavRow
          icon="checkmark-circle-outline"
          label={t('guide.checkEligibility')}
          onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.ELIGIBILITY })}
        />
        <NavRow
          icon="help-circle-outline"
          label={t('guide.needHelp')}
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
});

export default GuideScreen;
