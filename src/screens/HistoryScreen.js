import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Button, Card, NavRow, ScreenContainer } from '../components';
import { RECENT_ACTIVITY, getSchemeById, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function HistoryScreen({ navigation }) {
  const { t, language } = useTranslation();

  const handlePress = (item) => {
    if (item.type === 'scheme' && item.schemeId) {
      const scheme = getSchemeById(item.schemeId);
      if (scheme) {
        navigation.navigate(ROUTES.DETAILS, {
          schemeId: scheme.id,
          title: getSchemeText(scheme, 'title', language),
          scheme,
        });
        return;
      }
    }
    if (item.type === 'compare') {
      navigation.navigate(ROUTES.COMPARE);
      return;
    }
    navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.ELIGIBILITY });
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('history.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('history.subtitle')}
      </AppText>

      <Card padding="none" style={styles.card}>
        {RECENT_ACTIVITY.map((item, index) => (
          <NavRow
            key={item.id}
            icon={item.icon}
            iconVariant={item.iconVariant}
            label={t(item.titleKey)}
            description={t(item.timeKey)}
            showDivider={index < RECENT_ACTIVITY.length - 1}
            onPress={() => handlePress(item)}
          />
        ))}
      </Card>

      <Button
        title={t('history.openSchemes')}
        variant="outline"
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

export default HistoryScreen;
