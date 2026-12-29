import React from 'react';
import { StyleSheet } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  NavRow,
  ScreenContainer,
} from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function DetailsScreen({ navigation, route }) {
  const { t } = useTranslation();
  const selectedTitle = route?.params?.title || t('details.defaultItem');

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('details.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('details.subtitle')}
      </AppText>

      <Card variant="cream" padding="lg" style={styles.infoCard}>
        <Badge label={t('details.selectedLabel')} variant="terracotta" style={styles.badge} />
        <AppText variant="h2" color={colors.soilBrown}>
          {selectedTitle}
        </AppText>
      </Card>

      <Card padding="none" style={styles.listCard}>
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
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
      </Card>

      <Button
        title={t('details.goToSaved')}
        variant="primary"
        leftIcon="bookmark-outline"
        onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SAVED })}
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
  infoCard: {
    marginBottom: spacing.lg,
  },
  badge: {
    marginBottom: spacing.sm,
  },
  listCard: {
    marginBottom: spacing.lg,
  },
});

export default DetailsScreen;
