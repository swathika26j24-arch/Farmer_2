import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavRow, PrimaryButton, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function EligibilityScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Text style={styles.title}>{t('eligibility.title')}</Text>
      <Text style={styles.subtitle}>{t('eligibility.subtitle')}</Text>

      <View style={styles.card}>
        <NavRow
          icon="document-text-outline"
          label={t('eligibility.openDetails')}
          onPress={() =>
            navigation.navigate(ROUTES.DETAILS, {
              title: t('schemes.sampleTitle'),
            })
          }
        />
      </View>

      <PrimaryButton
        title={t('eligibility.browseSchemes')}
        onPress={() => navigation.navigate(ROUTES.SCHEMES)}
        style={styles.button}
      />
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
    marginBottom: spacing.lg,
  },
  button: {
    marginTop: spacing.xs,
  },
});

export default EligibilityScreen;
