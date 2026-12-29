import React, { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  DataStatusBadge,
  Divider,
  DocumentChecklist,
  ReminderModal,
  ScreenContainer,
  SectionHeader,
} from '../components';
import {
  SCHEMES,
  getSchemeById,
  getSchemeList,
  getSchemeText,
} from '../data';
import { isApprovedOfficialUrl } from '../services/officialLinkService';
import { ROUTES } from '../navigation/routes';
import {
  DATA_ORIGIN,
  REMINDER_TYPES,
  getSchemeDataOrigin,
  useCompareSchemes,
  useGuideProgress,
  useHistory,
  useOfflineData,
  useSavedSchemes,
} from '../services';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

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
  const { isInCompare } = useCompareSchemes();
  const { getSchemeProgress, setDocumentStatus } = useGuideProgress();
  const { recordViewScheme } = useHistory();
  const { cachedAt, isCached } = useOfflineData();
  const [reminderModalVisible, setReminderModalVisible] = useState(false);

  const schemeOrigin = getSchemeDataOrigin(scheme, isCached);
  const formattedCachedAt = cachedAt
    ? (() => {
        try {
          const d = new Date(cachedAt);
          return Number.isNaN(d.getTime())
            ? t('offline.notCachedYet')
            : d.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
              });
        } catch {
          return t('offline.notCachedYet');
        }
      })()
    : t('offline.notCachedYet');
  const scheme =
    route?.params?.scheme ||
    getSchemeById(route?.params?.schemeId) ||
    SCHEMES[0];

  const selectedTitle = scheme
    ? getSchemeText(scheme, 'title', language)
    : route?.params?.title || t('details.defaultItem');
  const bookmarked = scheme ? isSaved(scheme.id) : false;
  const inCompare = scheme ? isInCompare(scheme.id) : false;

  useEffect(() => {
    if (scheme?.id) {
      recordViewScheme(scheme.id);
    }
    // Record once per viewed schemeId
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scheme?.id]);

  const benefits = getSchemeList(scheme, 'benefits', language);
  const eligibility = getSchemeList(scheme, 'eligibility', language);
  const documents = getSchemeList(scheme, 'documents', language);
  const steps = getSchemeList(scheme, 'steps', language);
  const guideProgress = getSchemeProgress(scheme.id, steps.length, documents.length);
  const guideButtonTitle = guideProgress.isCompleted
    ? t('details.guideCompleted')
    : guideProgress.isStarted
      ? t('details.resumeGuide').replace('{percent}', String(guideProgress.percentage))
      : t('details.startGuide');

  const handleOpenPortal = async () => {
    if (!scheme?.officialUrl) {
      return;
    }
    if (!isApprovedOfficialUrl(scheme.officialUrl)) {
      Alert.alert(
        t('errors.linkOpenTitle'),
        `${t('errors.linkOpenMessage')}\n${scheme.officialUrl}`
      );
      return;
    }
    try {
      const supported = await Linking.canOpenURL(scheme.officialUrl);
      if (supported) {
        await Linking.openURL(scheme.officialUrl);
      } else {
        Alert.alert(
          t('errors.linkOpenTitle'),
          `${t('errors.linkOpenMessage')}\n${scheme.officialUrl}`
        );
      }
    } catch {
      Alert.alert(
        t('errors.linkOpenTitle'),
        `${t('errors.linkOpenMessage')}\n${scheme.officialUrl}`
      );
    }
  };

  const handleCheckEligibility = () => {
    navigation.navigate(ROUTES.MAIN_TABS, {
      screen: ROUTES.ELIGIBILITY,
      params: { schemeId: scheme.id, scheme },
    });
  };

  const handleCompare = () => {
    navigation.navigate(ROUTES.COMPARE, {
      schemeId: scheme.id,
      scheme,
    });
  };

  const handleStartGuide = () => {
    navigation.navigate(ROUTES.GUIDE, {
      topic: 'apply',
      schemeId: scheme.id,
      scheme,
    });
  };

  return (
    <ScreenContainer scrollable>
      {/* Header Summary */}
      <View style={styles.headerBadges}>
        <Badge label={getSchemeText(scheme, 'badge', language)} variant="terracotta" />
        {scheme.isSampleData ? (
          <Badge label={getSchemeText(scheme, 'dataLabel', language)} variant="wheat" />
        ) : null}
      </View>
      <AppText variant="h1" style={styles.title}>
        {selectedTitle}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {getSchemeText(scheme, 'summary', language)}
      </AppText>

      {/* Primary Action Buttons: Save, Check Eligibility, Compare, Start Guide */}
      <View style={styles.actionGrid}>
        <Button
          title={bookmarked ? t('details.savedScheme') : t('details.saveScheme')}
          variant={bookmarked ? 'secondary' : 'outline'}
          size="sm"
          leftIcon={bookmarked ? 'bookmark' : 'bookmark-outline'}
          onPress={() => toggleSaved(scheme.id)}
          fullWidth={false}
          style={styles.actionHalf}
        />
        <Button
          title={t('details.compareAction')}
          variant={inCompare ? 'secondary' : 'outline'}
          size="sm"
          leftIcon={inCompare ? 'checkmark-circle-outline' : 'git-compare-outline'}
          onPress={handleCompare}
          fullWidth={false}
          style={styles.actionHalf}
        />
        <Button
          title={t('details.checkEligibility')}
          variant="primary"
          size="sm"
          leftIcon="checkmark-circle-outline"
          onPress={handleCheckEligibility}
          fullWidth={false}
          style={styles.actionHalf}
        />
        <Button
          title={guideButtonTitle}
          variant="secondary"
          size="sm"
          leftIcon={guideProgress.isCompleted ? 'checkmark-circle-outline' : 'play-circle-outline'}
          onPress={handleStartGuide}
          fullWidth={false}
          style={styles.actionHalf}
        />
      </View>

      {/* Sample Data Banner */}
      <Card variant="cream" padding="md" style={styles.card}>
        <View style={styles.noticeRow}>
          <Ionicons name="alert-circle-outline" size={18} color={colors.primary} />
          <AppText variant="caption" color={colors.soilBrown} style={styles.noticeText}>
            {t('details.sampleBanner')}
          </AppText>
        </View>
      </Card>

      {/* Verification Status, Data Origin & Official Portal */}
      <Card variant="elevated" padding="md" style={styles.card}>
        <View style={styles.originRow}>
          <DataStatusBadge origin={schemeOrigin} />
          {isCached ? <DataStatusBadge origin={DATA_ORIGIN.CACHED} /> : null}
        </View>
        <Divider verticalSpacing="sm" />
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
        <Divider verticalSpacing="sm" />
        <View style={styles.metaRow}>
          <AppText variant="bodySmall">{t('offline.cachedDateLabel')}</AppText>
          <AppText variant="caption" color={colors.textSecondary} style={styles.metaValue}>
            {formattedCachedAt}
          </AppText>
        </View>
        <Divider verticalSpacing="sm" />
        <View style={styles.legendBox}>
          <AppText variant="label" color={colors.soilBrown}>
            {t('offline.legendTitle')}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            • {t('offline.legendSample')}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            • {t('offline.legendCached')}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            • {t('offline.legendVerified')}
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
                variant="outline"
                size="sm"
                rightIcon="open-outline"
                onPress={handleOpenPortal}
                style={styles.portalBtn}
              />
            </View>
          </>
        ) : null}
      </Card>

      {/* Benefits */}
      <SectionHeader title={t('details.benefitsTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <BulletList items={benefits} icon="gift-outline" />
      </Card>

      {/* Eligibility */}
      <SectionHeader title={t('details.eligibilityTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <BulletList
          items={eligibility}
          icon="checkmark-circle-outline"
          iconColor={colors.success}
        />
      </Card>

      {/* Required Documents Checklist (Prepared / Pending / N/A) */}
      <SectionHeader
        title={`${t('details.documentsTitle')} (${documents.length})`}
        subtitle={t('guide.savedLocallyHint')}
      />
      <Card variant="elevated" padding="md" style={styles.card}>
        <DocumentChecklist
          documents={documents}
          docStatuses={guideProgress.docStatuses}
          preparedCount={guideProgress.preparedDocsCount}
          pendingCount={guideProgress.pendingDocsCount}
          naCount={guideProgress.naDocsCount}
          docsPercentage={guideProgress.docsPercentage}
          onChangeStatus={(docIdx, status) =>
            setDocumentStatus(scheme.id, docIdx, status)
          }
          labels={{
            prepared: t('guide.docStatus.prepared'),
            pending: t('guide.docStatus.pending'),
            na: t('guide.docStatus.na'),
            completionLabel: t('guide.docStatus.completionLabel')
              .replace('{prepared}', String(guideProgress.preparedDocsCount))
              .replace('{applicable}', String(guideProgress.applicableDocsCount)),
          }}
        />
      </Card>

      {/* Application Steps */}
      <SectionHeader title={t('details.stepsTitle')} />
      <Card variant="elevated" padding="md" style={styles.card}>
        <View style={styles.bulletList}>
          {steps.map((step, idx) => (
            <View key={`${idx}-${step}`} style={styles.stepRow}>
              <View style={styles.stepIndicatorCol}>
                <View style={styles.stepNum}>
                  <AppText variant="caption" color={colors.white} style={styles.stepNumText}>
                    {idx + 1}
                  </AppText>
                </View>
                {idx < steps.length - 1 ? <View style={styles.stepLine} /> : null}
              </View>
              <AppText variant="bodySmall" color={colors.soilBrown} style={styles.stepText}>
                {step}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      {/* Bottom Quick Actions */}
      <View style={styles.bottomActions}>
        <Button
          title={t('reminders.setReminderButton')}
          variant="outline"
          leftIcon="notifications-outline"
          onPress={() => setReminderModalVisible(true)}
        />
        <Button
          title={t('details.goToSaved')}
          variant="primary"
          leftIcon="bookmarks-outline"
          onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SAVED })}
        />
      </View>

      <ReminderModal
        visible={reminderModalVisible}
        onClose={() => setReminderModalVisible(false)}
        schemeId={scheme.id}
        schemeTitle={selectedTitle}
        defaultType={REMINDER_TYPES.DOCUMENT_PREP}
        onScheduled={() =>
          Alert.alert(
            t('reminders.scheduledTitle'),
            t('reminders.scheduledBody', { scheme: selectedTitle })
          )
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.md,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginBottom: spacing.md,
  },
  actionHalf: {
    width: '48.5%',
  },
  card: {
    marginBottom: spacing.lg,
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
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  originRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  legendBox: {
    gap: 3,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.sm,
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
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  stepIndicatorCol: {
    alignItems: 'center',
    width: 24,
  },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontWeight: '700',
    fontSize: 11,
  },
  stepLine: {
    width: 2,
    flex: 1,
    minHeight: 16,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  stepText: {
    flex: 1,
    paddingTop: 2,
    paddingBottom: spacing.xs,
  },
  bottomActions: {
    gap: spacing.sm,
  },
});

export default DetailsScreen;
