import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Button, Card, NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function CompareScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('compare.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('compare.subtitle')}
      </AppText>

      <Card padding="none" style={styles.card}>
        <NavRow
          icon="document-text-outline"
          label={t('compare.openDetails')}
          showDivider={false}
          onPress={() =>
            navigation.navigate(ROUTES.DETAILS, {
              title: t('schemes.sampleTitle'),
            })
          }
        />
      </Card>

      <Button
        title={t('compare.openSchemes')}
        variant="secondary"
        onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })}
      />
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
  card: {
    marginBottom: spacing.lg,
  },
});

export default CompareScreen;
