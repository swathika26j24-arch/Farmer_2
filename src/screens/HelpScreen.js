import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Card, NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function HelpScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('help.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('help.subtitle')}
      </AppText>

      <Card padding="none">
        <NavRow
          icon="book-outline"
          label={t('help.openGuide')}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
        <NavRow
          icon="settings-outline"
          label={t('help.openSettings')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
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
});

export default HelpScreen;
