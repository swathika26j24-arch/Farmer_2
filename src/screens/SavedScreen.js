import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Button, Card, NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function SavedScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('saved.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('saved.subtitle')}
      </AppText>

      <Card padding="none" style={styles.card}>
        <NavRow
          icon="document-text-outline"
          label={t('saved.openDetails')}
          onPress={() =>
            navigation.navigate(ROUTES.DETAILS, {
              title: t('schemes.sampleTitle'),
            })
          }
        />
        <NavRow
          icon="time-outline"
          label={t('saved.openHistory')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HISTORY)}
        />
      </Card>

      <Button
        title={t('saved.browseSchemes')}
        variant="primary"
        onPress={() => navigation.navigate(ROUTES.SCHEMES)}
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

export default SavedScreen;
