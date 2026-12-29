import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NavRow, PrimaryButton, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function DetailsScreen({ navigation, route }) {
  const { t } = useTranslation();
  const selectedTitle = route?.params?.title || t('details.defaultItem');

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('details.title')}</Text>
        <Text style={styles.subtitle}>{t('details.subtitle')}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>{t('details.selectedLabel')}</Text>
          <Text style={styles.infoValue}>{selectedTitle}</Text>
        </View>

        <View style={styles.listCard}>
          <NavRow
            icon="checkmark-circle-outline"
            label={t('details.checkEligibility')}
            onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.ELIGIBILITY })}
          />
          <NavRow
            icon="git-compare-outline"
            label={t('details.compareAction')}
            onPress={() => navigation.navigate(ROUTES.COMPARE)}
          />
          <NavRow
            icon="book-outline"
            label={t('details.viewGuide')}
            onPress={() => navigation.navigate(ROUTES.GUIDE)}
          />
        </View>

        <PrimaryButton
          title={t('details.goToSaved')}
          onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SAVED })}
          style={styles.button}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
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
    marginBottom: spacing.lg,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  infoLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.primary,
  },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  button: {
    marginTop: spacing.xs,
  },
});

export default DetailsScreen;
