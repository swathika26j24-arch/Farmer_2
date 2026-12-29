import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Card, NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function GuideScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('guide.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('guide.subtitle')}
      </AppText>

      <Card padding="none">
        <NavRow
          icon="checkmark-circle-outline"
          label={t('guide.checkEligibility')}
          onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.ELIGIBILITY })}
        />
        <NavRow
          icon="help-circle-outline"
          label={t('guide.needHelp')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HELP)}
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

export default GuideScreen;
