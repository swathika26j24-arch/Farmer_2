import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  NavRow,
  ScreenContainer,
} from '../components';
import { getSchemeById, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function DetailsScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const scheme = route?.params?.scheme || getSchemeById(route?.params?.schemeId);
  const selectedTitle = scheme
    ? getSchemeText(scheme, 'title', language)
    : route?.params?.title || t('details.defaultItem');

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {selectedTitle}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {scheme ? getSchemeText(scheme, 'summary', language) : t('details.subtitle')}
      </AppText>

      <Card variant="cream" padding="lg" style={styles.infoCard}>
        <Badge
          label={scheme ? getSchemeText(scheme, 'badge', language) : t('details.selectedLabel')}
          variant="terracotta"
          style={styles.badge}
        />
        <AppText variant="h2" color={colors.soilBrown}>
          {selectedTitle}
        </AppText>

        {scheme ? (
          <>
            <Divider verticalSpacing="md" />
            <View style={styles.metaRow}>
              <AppText variant="bodySmall">{t('details.benefitLabel')}</AppText>
              <AppText variant="h3" color={colors.primary}>
                {getSchemeText(scheme, 'benefit', language)}
              </AppText>
            </View>
            <View style={styles.metaRow}>
              <AppText variant="bodySmall">{t('details.documentsLabel')}</AppText>
              <AppText variant="h3" color={colors.soilBrown}>
                {scheme.documentsCount}
              </AppText>
            </View>
          </>
        ) : null}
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
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  listCard: {
    marginBottom: spacing.lg,
  },
});

export default DetailsScreen;
