import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  NavRow,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { getSchemeById, getSchemeList, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useSavedSchemes } from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

function BulletList({ items, icon = 'checkmark-circle-outline', iconColor = colors.primary }) {
  return (
    <View style={styles.bulletList}>
      {items.map((item, idx) => (
        <View key={`${idx}-${item}`} style={styles.bulletRow}>
          <Ionicons name={icon} size={18} color={iconColor} style={styles.bulletIcon} />
          <AppText variant="bodySmall" color={colors.soilBrown} style={styles.bulletText}>
            {item}
          </AppText>
        </View>
      ))}
    </View>
  );
}

export function DetailsScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const { isSaved, toggleSaved } = useSavedSchemes();
  const scheme = route?.params?.scheme || getSchemeById(route?.params?.schemeId);
  const selectedTitle = scheme
    ? getSchemeText(scheme, 'title', language)
    : route?.params?.title || t('details.defaultItem');
  const bookmarked = scheme ? isSaved(scheme.id) : false;

  const benefits = getSchemeList(scheme, 'benefits', language);
  const eligibility = getSchemeList(scheme, 'eligibility', language);
  const documents = getSchemeList(scheme, 'documents', language);
  const steps = getSchemeList(scheme, 'steps', language);

  const handleOpenPortal = async () => {
    if (!scheme?.officialUrl) {
      return;
    }
    try {
      const supported = await Linking.canOpenURL(scheme.officialUrl);
      if (supported) {
        await Linking.openURL(scheme.officialUrl);
      }
    } catch (error) {
      console.warn('Failed to open official URL:', error);
    }
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {selectedTitle}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {scheme ? getSchemeText(scheme, 'summary', language) : t('details.subtitle')}
      </AppText>

      <Card variant="cream" padding="md" style={styles.sampleNotice}>
        <View style={styles.noticeRow}>
          <Ionicons name="alert-circle-outline" size={18} color={colors.primary} />
          <AppText variant="caption" color={colors.soilBrown} style={styles.noticeText}>
            {t('details.sampleBanner')}
          </AppText>
        </View>
      </Card>

      {scheme ? (
        <>
          <Card variant="elevated" padding="md" style={styles.card}>
            <Badge
              label={getSchemeText(scheme, 'badge', language)}
              variant="terracotta"
              style={styles.badge}
            />
            <View style={styles.metaRow}>
              <AppText variant="bodySmall">{t('details.stateLabel')}</AppText>
              <AppText variant="caption" color={colors.soilBrown} style={styles.metaValue}>
                {getSchemeText(scheme, 'state', language)}
              </AppText>
            </View>
            <Divider verticalSpacing="sm" />
            <View style={styles.metaRow}>
              <AppText variant="bodySmall">{t('details.verificationStatusLabel')}</AppText>
              <Badge
                label={getSchemeText(scheme, 'verificationStatus', language)}
                variant="wheat"
              />
            </View>
            <Divider verticalSpacing="sm" />
            <View style={styles.metaRow}>
              <AppText variant="bodySmall">{t('details.verificationDateLabel')}</AppText>
              <AppText variant="caption" color={colors.textSecondary} style={styles.metaValue}>
                {scheme.verificationDate || t('details.notVerifiedDate')}
              </AppText>
            </View>
            {scheme.officialUrl ? (
              <>
                <Divider verticalSpacing="sm" />
                <View style={styles.urlBlock}>
                  <AppText variant="bodySmall">{t('details.officialUrlLabel')}</AppText>
                  <AppText variant="caption" color={colors.primary} style={styles.urlText}>
                    {scheme.officialUrl}
                  </AppText>
                  <Button
                    title={t('details.openOfficialPortal')}
                    variant="secondary"
                    size="sm"
                    rightIcon="open-outline"
                    onPress={handleOpenPortal}
                    style={styles.portalBtn}
                  />
                </View>
              </>
            ) : null}
          </Card>

          <SectionHeader title={t('details.benefitsTitle')} />
          <Card variant="elevated" padding="md" style={styles.card}>
            <BulletList items={benefits} icon="gift-outline" />
          </Card>

          <SectionHeader title={t('details.eligibilityTitle')} />
          <Card variant="elevated" padding="md" style={styles.card}>
            <BulletList items={eligibility} icon="checkmark-circle-outline" iconColor={colors.success} />
          </Card>

          <SectionHeader title={t('details.documentsTitle')} />
          <Card variant="elevated" padding="md" style={styles.card}>
            <BulletList items={documents} icon="document-text-outline" />
          </Card>

          <SectionHeader title={t('details.stepsTitle')} />
          <Card variant="elevated" padding="md" style={styles.card}>
            <View style={styles.bulletList}>
              {steps.map((step, idx) => (
                <View key={`${idx}-${step}`} style={styles.bulletRow}>
                  <View style={styles.stepNum}>
                    <AppText variant="caption" color={colors.white} style={styles.stepNumText}>
                      {idx + 1}
                    </AppText>
                  </View>
                  <AppText variant="bodySmall" color={colors.soilBrown} style={styles.bulletText}>
                    {step}
                  </AppText>
                </View>
              ))}
            </View>
          </Card>
        </>
      ) : null}

      <Card padding="none" style={styles.card}>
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

      {scheme ? (
        <Button
          title={bookmarked ? t('details.savedScheme') : t('details.saveScheme')}
          variant={bookmarked ? 'secondary' : 'outline'}
          leftIcon={bookmarked ? 'bookmark' : 'bookmark-outline'}
          onPress={() => toggleSaved(scheme.id)}
          style={styles.bookmarkButton}
        />
      ) : null}

      <Button
        title={t('details.goToSaved')}
        variant="primary"
        leftIcon="bookmarks-outline"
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
    marginBottom: spacing.md,
  },
  sampleNotice: {
    marginBottom: spacing.md,
  },
  noticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  noticeText: {
    flex: 1,
    fontWeight: '600',
  },
  card: {
    marginBottom: spacing.lg,
  },
  badge: {
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metaValue: {
    flex: 1,
    textAlign: 'right',
    fontWeight: '600',
  },
  urlBlock: {
    gap: spacing.xs,
  },
  urlText: {
    fontWeight: '600',
  },
  portalBtn: {
    marginTop: spacing.xs,
  },
  bulletList: {
    gap: spacing.sm + 2,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  bulletIcon: {
    marginTop: 2,
  },
  bulletText: {
    flex: 1,
  },
  stepNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumText: {
    fontWeight: '700',
    fontSize: 11,
  },
  bookmarkButton: {
    marginBottom: spacing.sm,
  },
});

export default DetailsScreen;
