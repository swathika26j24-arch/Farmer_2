import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NavRow, PrimaryButton, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function SchemesScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('schemes.title')}</Text>
        <Text style={styles.subtitle}>{t('schemes.subtitle')}</Text>

        <View style={styles.previewCard}>
          <Text style={styles.cardTitle}>{t('schemes.sampleTitle')}</Text>
          <Text style={styles.cardDescription}>{t('schemes.sampleDescription')}</Text>
          <PrimaryButton
            title={t('schemes.openDetails')}
            onPress={() =>
              navigation.navigate(ROUTES.DETAILS, {
                schemeId: 'sample-1',
                title: t('schemes.sampleTitle'),
              })
            }
          />
        </View>

        <View style={styles.listCard}>
          <NavRow
            icon="git-compare-outline"
            label={t('schemes.openCompare')}
            onPress={() => navigation.navigate(ROUTES.COMPARE)}
          />
          <NavRow
            icon="book-outline"
            label={t('schemes.openGuide')}
            onPress={() => navigation.navigate(ROUTES.GUIDE)}
          />
        </View>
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
  previewCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  cardDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
});

export default SchemesScreen;
