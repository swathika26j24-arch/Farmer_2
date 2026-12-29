import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  DocumentChecklist,
  FilterChip,
  NavRow,
  ReminderModal,
  ScreenContainer,
} from '../components';
import { SCHEMES, getSchemeById, getSchemeList, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { REMINDER_TYPES, useGuideProgress, useHistory } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

export function GuideScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const {
    isLoaded,
    getSchemeProgress,
    toggleStep,
    setDocumentStatus,
    resetSchemeProgress,
    getLastActiveSchemeId,
  } = useGuideProgress();
  const { recordGuideProgress } = useHistory();

  const topic = route?.params?.topic;
  const incomingId = route?.params?.schemeId || route?.params?.scheme?.id;
  const [selectedId, setSelectedId] = useState(incomingId || SCHEMES[0].id);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const screenScrollRef = useRef(null);
  const stepChecklistY = useRef(0);

  useEffect(() => {
    if (incomingId) {
      setSelectedId(incomingId);
      setHighlightedStep(null);
    } else if (isLoaded) {
      const lastId = getLastActiveSchemeId();
      if (lastId) {
        setSelectedId(lastId);
      }
    }
    // Hydrate resume target once loaded or when incoming param changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingId, isLoaded]);

  const activeScheme = getSchemeById(selectedId) || SCHEMES[0];
  const steps = getSchemeList(activeScheme, 'steps', language);
  const documents = getSchemeList(activeScheme, 'documents', language);

  const progress = useMemo(
    () => getSchemeProgress(activeScheme.id, steps.length, documents.length),
    [activeScheme.id, documents.length, getSchemeProgress, steps.length]
  );

  const resumeSchemeId = useMemo(
    () => getLastActiveSchemeId(activeScheme.id),
    [activeScheme.id, getLastActiveSchemeId]
  );
  const resumeScheme = resumeSchemeId ? getSchemeById(resumeSchemeId) : null;
  const resumeProgress = resumeScheme
    ? getSchemeProgress(
        resumeScheme.id,
        getSchemeList(resumeScheme, 'steps', language).length,
        getSchemeList(resumeScheme, 'documents', language).length
      )
    : null;

  const handleResumeNextStep = () => {
    setHighlightedStep(progress.nextStepIndex);
    screenScrollRef.current?.scrollTo({ y: stepChecklistY.current, animated: true });
  };

  return (
    <ScreenContainer scrollable scrollRef={screenScrollRef}>
      <AppText variant="h1" style={styles.title}>
        {t('guide.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('guide.subtitle')}
      </AppText>

      {/* Resume Another Saved Scheme Banner */}
      {resumeScheme && resumeProgress && !resumeProgress.isCompleted ? (
        <Card variant="cream" padding="md" style={styles.resumeCard}>
          <View style={styles.resumeTop}>
            <View style={styles.resumeTextWrap}>
              <AppText variant="label" color={colors.primary}>
                {t('guide.resumeBannerTitle')}
              </AppText>
              <AppText variant="h3" numberOfLines={1} style={styles.resumeTitle}>
                {getSchemeText(resumeScheme, 'title', language)}
              </AppText>
            </View>
            <Badge label={`${resumeProgress.percentage}%`} variant="terracotta" />
          </View>
          <View style={styles.miniTrack}>
            <View
              style={[
                styles.miniFill,
                { width: `${resumeProgress.percentage}%` },
              ]}
            />
          </View>
          <Button
            title={t('guide.resumeButton')}
            variant="primary"
            size="sm"
            leftIcon="play-circle-outline"
            onPress={() => {
              setSelectedId(resumeScheme.id);
              setHighlightedStep(resumeProgress.nextStepIndex);
              requestAnimationFrame(() => {
                screenScrollRef.current?.scrollTo({ y: stepChecklistY.current, animated: true });
              });
            }}
            fullWidth={false}
          />
        </Card>
      ) : null}

      {/* Scheme Selector Chips with Per-Scheme Progress */}
      <AppText variant="label" color={colors.soilBrown} style={styles.selectorLabel}>
        {t('guide.selectSchemeLabel')}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {SCHEMES.map((item) => {
          const itemProg = getSchemeProgress(
            item.id,
            getSchemeList(item, 'steps', language).length,
            getSchemeList(item, 'documents', language).length
          );
          const baseLabel = getSchemeText(item, 'badge', language).replace(
            /^Sample · |^மாதிரி · /,
            ''
          );
          const chipLabel = itemProg.isStarted
            ? `${baseLabel} · ${itemProg.percentage}%`
            : baseLabel;

          return (
            <FilterChip
              key={item.id}
              label={chipLabel}
              icon={itemProg.isCompleted ? 'checkmark-circle' : undefined}
              active={selectedId === item.id}
              onPress={() => {
                setSelectedId(item.id);
                setHighlightedStep(null);
              }}
            />
          );
        })}
      </ScrollView>

      {/* Active Scheme Progress Summary */}
      <Card variant="accent" padding="lg" style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <View style={styles.progressTitleWrap}>
            <Badge label={t('guide.selectedSchemeLabel')} variant="wheat" />
            <AppText variant="h2" color={colors.white} style={styles.activeSchemeName}>
              {getSchemeText(activeScheme, 'title', language)}
            </AppText>
          </View>
          <View style={styles.percentCircle}>
            <AppText variant="h2" color={colors.soilBrown}>
              {progress.percentage}%
            </AppText>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress.percentage}%`,
                backgroundColor: progress.isCompleted ? colors.success : colors.goldenWheat,
              },
            ]}
          />
        </View>

        <View style={styles.progressMetaRow}>
          <AppText variant="caption" color={colors.harvestCream}>
            {t('guide.stepsProgress')
              .replace('{done}', String(progress.doneStepsCount))
              .replace('{total}', String(steps.length))}
          </AppText>
          <AppText variant="caption" color={colors.harvestCream}>
            {t('guide.docsProgress')
              .replace('{done}', String(progress.preparedDocsCount))
              .replace('{applicable}', String(progress.applicableDocsCount))}
          </AppText>
        </View>

        <View style={styles.progressActionsRow}>
          {progress.isCompleted ? (
            <Badge
              label={t('guide.completeBadge')}
              variant="wheat"
              icon="checkmark-circle"
            />
          ) : (
            <Button
              title={t('guide.resumeStepButton').replace(
                '{step}',
                String(progress.nextStepIndex + 1)
              )}
              variant="secondary"
              size="sm"
              leftIcon="arrow-down-circle-outline"
              onPress={handleResumeNextStep}
              fullWidth={false}
            />
          )}

          {progress.isStarted ? (
            <Pressable
              onPress={() => {
                resetSchemeProgress(activeScheme.id);
                setHighlightedStep(null);
              }}
              hitSlop={8}
              style={styles.resetLinkWrap}
            >
              <Ionicons name="refresh-outline" size={16} color={colors.harvestCream} />
              <AppText variant="caption" color={colors.harvestCream} style={styles.resetText}>
                {t('guide.resetProgress')}
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </Card>

      {/* Application Steps Checklist */}
      <Card
        variant={topic === 'apply' ? 'cream' : 'elevated'}
        padding="lg"
        style={styles.card}
        onLayout={({ nativeEvent }) => {
          stepChecklistY.current = nativeEvent.layout.y;
        }}
      >
        <View style={styles.sectionTop}>
          <AppText variant="h2">{t('guide.topicApply')}</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('guide.savedLocallyHint')}
          </AppText>
        </View>
        <View style={styles.checklist}>
          {steps.map((step, idx) => {
            const done = progress.completedSteps.includes(idx);
            const isNext =
              !done &&
              (highlightedStep === idx ||
                (highlightedStep === null && progress.isStarted && idx === progress.nextStepIndex));

            return (
              <Pressable
                key={`${activeScheme.id}-step-${idx}`}
                onPress={() => {
                  const alreadyDone = progress.completedSteps.includes(idx);
                  toggleStep(activeScheme.id, idx, steps.length);
                  const nextDone = progress.completedTotal + (alreadyDone ? -1 : 1);
                  const nextPct =
                    progress.totalItems > 0
                      ? Math.round((Math.max(0, nextDone) / progress.totalItems) * 100)
                      : 0;
                  recordGuideProgress(activeScheme.id, nextPct);
                  setHighlightedStep(null);
                }}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: done }}
                style={[
                  styles.checkRow,
                  done && styles.checkRowDone,
                  isNext && styles.checkRowNext,
                ]}
              >
                <Ionicons
                  name={done ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={done ? colors.success : isNext ? colors.primary : colors.textSecondary}
                />
                <View style={styles.checkContent}>
                  {isNext ? (
                    <Badge
                      label={t('guide.nextStepBadge')}
                      variant="wheat"
                      style={styles.nextBadge}
                    />
                  ) : null}
                  <AppText
                    variant="bodySmall"
                    color={colors.soilBrown}
                    style={[styles.stepText, done && styles.stepTextDone]}
                  >
                    {idx + 1}. {step}
                  </AppText>
                </View>
              </Pressable>
            );
          })}
        </View>
      </Card>

      {/* Documents Checklist */}
      <Card
        variant={topic === 'documents' ? 'cream' : 'elevated'}
        padding="lg"
        style={styles.card}
      >
        <View style={styles.sectionTop}>
          <AppText variant="h2">{t('guide.topicDocuments')}</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('guide.savedLocallyHint')}
          </AppText>
        </View>
        <DocumentChecklist
          documents={documents}
          docStatuses={progress.docStatuses}
          preparedCount={progress.preparedDocsCount}
          pendingCount={progress.pendingDocsCount}
          naCount={progress.naDocsCount}
          docsPercentage={progress.docsPercentage}
          onChangeStatus={(docIdx, status) => {
            setDocumentStatus(activeScheme.id, docIdx, status);
            const nextStatuses = { ...progress.docStatuses, [String(docIdx)]: status };
            let nextPrepared = 0;
            let nextNa = 0;
            for (let i = 0; i < documents.length; i += 1) {
              const s = nextStatuses[String(i)] || 'pending';
              if (s === 'prepared') nextPrepared += 1;
              else if (s === 'na') nextNa += 1;
            }
            const nextTotal = steps.length + Math.max(0, documents.length - nextNa);
            const nextPct =
              nextTotal > 0
                ? Math.round(((progress.doneStepsCount + nextPrepared) / nextTotal) * 100)
                : 0;
            recordGuideProgress(activeScheme.id, nextPct);
          }}
          labels={{
            prepared: t('guide.docStatus.prepared'),
            pending: t('guide.docStatus.pending'),
            na: t('guide.docStatus.na'),
            completionLabel: t('guide.docStatus.completionLabel')
              .replace('{prepared}', String(progress.preparedDocsCount))
              .replace('{applicable}', String(progress.applicableDocsCount)),
          }}
        />
      </Card>

      <Divider verticalSpacing="xs" style={styles.bottomDivider} />
      <Card padding="none">
        <NavRow
          icon="notifications-outline"
          label={t('reminders.setReminderButton')}
          onPress={() => setReminderModalVisible(true)}
        />
        <NavRow
          icon="document-text-outline"
          label={t('guide.viewDetails')}
          onPress={() =>
            navigation.navigate(ROUTES.DETAILS, {
              schemeId: activeScheme.id,
              title: getSchemeText(activeScheme, 'title', language),
              scheme: activeScheme,
            })
          }
        />
        <NavRow
          icon="checkmark-circle-outline"
          label={t('guide.checkEligibility')}
          onPress={() =>
            navigation.navigate(ROUTES.MAIN_TABS, {
              screen: ROUTES.ELIGIBILITY,
              params: { schemeId: activeScheme.id, scheme: activeScheme },
            })
          }
        />
        <NavRow
          icon="help-circle-outline"
          label={t('guide.needHelp')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HELP)}
        />
      </Card>

      <ReminderModal
        visible={reminderModalVisible}
        onClose={() => setReminderModalVisible(false)}
        schemeId={activeScheme.id}
        schemeTitle={getSchemeText(activeScheme, 'title', language)}
        defaultType={
          topic === 'documents'
            ? REMINDER_TYPES.DOCUMENT_PREP
            : REMINDER_TYPES.FOLLOW_UP
        }
        onScheduled={() =>
          Alert.alert(
            t('reminders.scheduledTitle'),
            t('reminders.scheduledBody', {
              scheme: getSchemeText(activeScheme, 'title', language),
            })
          )
        }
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
  resumeCard: {
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  resumeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  resumeTextWrap: {
    flex: 1,
    gap: 2,
  },
  resumeTitle: {
    marginTop: 2,
  },
  miniTrack: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  miniFill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  selectorLabel: {
    marginBottom: spacing.xs,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  progressCard: {
    marginBottom: spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  progressTitleWrap: {
    flex: 1,
    gap: spacing.xs + 2,
  },
  activeSchemeName: {
    marginTop: 2,
  },
  percentCircle: {
    minWidth: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.goldenWheat,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(246, 232, 209, 0.3)',
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.pill,
  },
  progressMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  progressActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  resetLinkWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  resetText: {
    fontWeight: '600',
  },
  card: {
    marginBottom: spacing.md,
  },
  sectionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm + 2,
    gap: spacing.sm,
  },
  checklist: {
    gap: spacing.sm,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 4,
    gap: spacing.sm,
  },
  checkRowDone: {
    backgroundColor: colors.white,
    borderColor: colors.success,
  },
  checkRowNext: {
    backgroundColor: colors.secondarySoft,
    borderColor: colors.goldenWheat,
    borderWidth: 1.5,
  },
  checkContent: {
    flex: 1,
    gap: spacing.xs,
  },
  nextBadge: {
    marginBottom: 2,
  },
  stepText: {
    flex: 1,
  },
  stepTextDone: {
    textDecorationLine: 'line-through',
    opacity: 0.72,
  },
  bottomDivider: {
    marginBottom: spacing.md,
  },
});

export default GuideScreen;
