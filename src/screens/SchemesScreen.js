import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  NavRow,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function SchemesScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('schemes.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('schemes.subtitle')}
      </AppText>

      <Card variant="elevated" padding="lg" style={styles.previewCard}>
        <Badge label={t('screens.schemes')} variant="wheat" style={styles.badge} />
        <AppText variant="h2" style={styles.cardTitle}>
          {t('schemes.sampleTitle')}
        </AppText>
        <AppText variant="bodySmall" style={styles.cardDescription}>
          {t('schemes.sampleDescription')}
        </AppText>
        <View style={styles.buttonRow}>
          <Button
            title={t('schemes.openDetails')}
            rightIcon="arrow-forward"
            onPress={() =>
              navigation.navigate(ROUTES.DETAILS, {
                schemeId: 'sample-1',
                title: t('schemes.sampleTitle'),
              })
            }
          />
          <Button
            title={t('schemes.openCompare')}
            variant="outline"
            leftIcon="git-compare-outline"
            onPress={() => navigation.navigate(ROUTES.COMPARE)}
          />
        </View>
      </Card>

      <SectionHeader title={t('screens.guide')} />
      <Card padding="none">
        <NavRow
          icon="book-outline"
          label={t('schemes.openGuide')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.lg,
  },
  previewCard: {
    marginBottom: spacing.lg,
  },
  badge: {
    marginBottom: spacing.sm,
  },
  cardTitle: {
    marginBottom: spacing.xs,
  },
  cardDescription: {
    marginBottom: spacing.md,
  },
  buttonRow: {
    gap: spacing.sm,
  },
});

export default SchemesScreen;
