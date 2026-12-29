import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Badge, Card, NavRow, ScreenContainer } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function GuideScreen({ navigation, route }) {
  const { t } = useTranslation();
  const topic = route?.params?.topic;

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('guide.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('guide.subtitle')}
      </AppText>

      <Card variant={topic === 'apply' ? 'cream' : 'elevated'} padding="lg" style={styles.card}>
        {topic === 'apply' ? <Badge label={t('home.guides.applyTitle')} variant="terracotta" style={styles.badge} /> : null}
        <AppText variant="h2" style={styles.cardTitle}>
          {t('guide.topicApply')}
        </AppText>
        <AppText variant="bodySmall">{t('guide.topicApplyBody')}</AppText>
      </Card>

      <Card variant={topic === 'documents' ? 'cream' : 'elevated'} padding="lg" style={styles.card}>
        {topic === 'documents' ? <Badge label={t('home.guides.docsTitle')} variant="terracotta" style={styles.badge} /> : null}
        <AppText variant="h2" style={styles.cardTitle}>
          {t('guide.topicDocuments')}
        </AppText>
        <AppText variant="bodySmall">{t('guide.topicDocumentsBody')}</AppText>
      </Card>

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
  card: {
    marginBottom: spacing.md,
  },
  badge: {
    marginBottom: spacing.sm,
  },
  cardTitle: {
    marginBottom: spacing.xs,
  },
});

export default GuideScreen;
