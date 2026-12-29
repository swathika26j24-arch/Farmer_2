import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function HelpScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Text style={styles.title}>{t('help.title')}</Text>
      <Text style={styles.subtitle}>{t('help.subtitle')}</Text>

      <View style={styles.card}>
        <NavRow
          icon="book-outline"
          label={t('help.openGuide')}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
        <NavRow
          icon="settings-outline"
          label={t('help.openSettings')}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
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

export default HelpScreen;
