import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText, Card, NavRow, ScreenContainer, SectionHeader } from '../components';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { spacing } from '../theme';

export function ProfileScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('profile.title')}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {t('profile.subtitle')}
      </AppText>

      <SectionHeader title={t('profile.menuTitle')} />
      <Card padding="none">
        <NavRow
          icon="bookmark-outline"
          label={t('profile.saved')}
          onPress={() => navigation.navigate(ROUTES.SAVED)}
        />
        <NavRow
          icon="time-outline"
          label={t('profile.history')}
          onPress={() => navigation.navigate(ROUTES.HISTORY)}
        />
        <NavRow
          icon="settings-outline"
          label={t('profile.settings')}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
        />
        <NavRow
          icon="help-circle-outline"
          label={t('profile.help')}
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

export default ProfileScreen;
