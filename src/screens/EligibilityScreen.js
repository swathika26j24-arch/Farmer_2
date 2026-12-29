import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  FilterChip,
  ScreenContainer,
  SectionHeader,
} from '../components';
import {
  ELIGIBILITY_QUESTIONS,
  ELIGIBILITY_STORAGE_KEY,
  SCHEMES,
  evaluateAllSchemes,
  evaluateSchemeEligibility,
  getQuestionsForScheme,
  getSchemeById,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { storageService, useHistory } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

const STATUS_BADGE_VARIANT = {
  possible_match: 'wheat',
  needs_info: 'cream',
  unlikely_match: 'soft',
};

const STATUS_ICON = {
  possible_match: { name: 'checkmark-circle', color: colors.success },
  needs_info: { name: 'help-circle', color: colors.goldenWheat },
  unlikely_match: { name: 'alert-circle', color: colors.primary },
};

function ReasonList({ title, items, icon, iconColor }) {
  if (!items || items.length === 0) {
    return null;
  }
  return (
    <View style={styles.reasonSection}>
      <AppText variant="label" color={colors.soilBrown} style={styles.reasonHeader}>
        {title}
      </AppText>
      {items.map((text, idx) => (
        <View key={`${idx}-${text}`} style={styles.reasonRow}>
          <Ionicons name={icon} size={17} color={iconColor} style={styles.reasonIcon} />
          <AppText variant="caption" color={colors.soilBrown} style={styles.reasonText}>
            {text}
          </AppText>
        </View>
      ))}
    </View>
  );
}

export function EligibilityScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const { recordEligibilityCheck } = useHistory();
  const initialSchemeId = route?.params?.schemeId || route?.params?.scheme?.id || SCHEMES[0].id;

  const [mode, setMode] = useState('single'); // 'single' | 'all'
  const [selectedId, setSelectedId] = useState(initialSchemeId);
  const [profile, setProfile] = useState({});

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await storageService.getItem(ELIGIBILITY_STORAGE_KEY, {});
      if (mounted && saved && typeof saved === 'object') {
        setProfile(saved);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (route?.params?.schemeId) {
      setSelectedId(route.params.schemeId);
      setMode('single');
    }
  }, [route?.params?.schemeId]);

  const updateAnswer = (field, optionId) => {
    const next = {
      ...profile,
      [field]: profile[field] === optionId ? undefined : optionId,
    };
    setProfile(next);
    storageService.setItem(ELIGIBILITY_STORAGE_KEY, next);
    const evaluation = evaluateSchemeEligibility(activeScheme.id, next);
    recordEligibilityCheck(activeScheme.id, evaluation.status);
  };

  const handleReset = async () => {
    setProfile({});
    await storageService.removeItem(ELIGIBILITY_STORAGE_KEY);
  };

  const activeScheme = getSchemeById(selectedId) || SCHEMES[0];

  const questionsToShow = useMemo(
    () => (mode === 'single' ? getQuestionsForScheme(activeScheme.id) : ELIGIBILITY_QUESTIONS),
    [activeScheme.id, mode]
  );

  const singleResult = useMemo(
    () => evaluateSchemeEligibility(activeScheme.id, profile),
    [activeScheme.id, profile]
  );

  const allResults = useMemo(() => evaluateAllSchemes(profile), [profile]);

  const openSchemeDetails = (scheme) => {
    navigation.navigate(ROUTES.DETAILS, {
      schemeId: scheme.id,
      title: getSchemeText(scheme, 'title', language),
      scheme,
    });
  };

  const singleStatusIcon = STATUS_ICON[singleResult.status] || STATUS_ICON.needs_info;

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('eligibility.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('eligibility.subtitle')}
      </AppText>

      {/* No-Guarantee Disclaimer */}
      <Card variant="cream" padding="md" style={styles.disclaimerCard}>
        <View style={styles.disclaimerHeader}>
          <Ionicons name="shield-outline" size={18} color={colors.primary} />
          <AppText variant="label" color={colors.primary}>
            {t('checker.disclaimerTitle')}
          </AppText>
        </View>
        <AppText variant="caption" color={colors.soilBrown}>
          {t('checker.disclaimerBody')}
        </AppText>
      </Card>

      {/* Mode Switch */}
      <View style={styles.modeRow}>
        <Pressable
          onPress={() => setMode('single')}
          style={[styles.modeBtn, mode === 'single' && styles.modeBtnActive]}
        >
          <AppText
            variant="caption"
            color={mode === 'single' ? colors.white : colors.soilBrown}
            style={styles.modeLabel}
          >
            {t('checker.modeSingle')}
          </AppText>
        </Pressable>
        <Pressable
          onPress={() => setMode('all')}
          style={[styles.modeBtn, mode === 'all' && styles.modeBtnActive]}
        >
          <AppText
            variant="caption"
            color={mode === 'all' ? colors.white : colors.soilBrown}
            style={styles.modeLabel}
          >
            {t('checker.modeAll')} ({SCHEMES.length})
          </AppText>
        </Pressable>
      </View>

      {/* Scheme Selector for Single Mode */}
      {mode === 'single' ? (
        <>
          <AppText variant="label" color={colors.soilBrown} style={styles.selectorLabel}>
            {t('eligibility.selectSchemeLabel')}
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {SCHEMES.map((item) => (
              <FilterChip
                key={item.id}
                label={getSchemeText(item, 'badge', language)}
                active={selectedId === item.id}
                onPress={() => setSelectedId(item.id)}
              />
            ))}
          </ScrollView>
        </>
      ) : null}

      {/* Interactive Rule Questions */}
      <SectionHeader
        title={t('checker.questionsTitle')}
        actionLabel={t('checker.resetAnswers')}
        onActionPress={handleReset}
      />
      <Card variant="elevated" padding="md" style={styles.card}>
        {questionsToShow.map((q, idx) => (
          <View key={q.field}>
            {idx > 0 ? <Divider verticalSpacing="md" /> : null}
            <AppText variant="h3" style={styles.questionTitle}>
              {t(q.labelKey)}
            </AppText>
            <View style={styles.optionsWrap}>
              {q.options.map((option) => (
                <FilterChip
                  key={option.id}
                  label={t(option.labelKey)}
                  active={profile[q.field] === option.id}
                  onPress={() => updateAnswer(q.field, option.id)}
                />
              ))}
            </View>
          </View>
        ))}
      </Card>

      {/* Results Area */}
      {mode === 'single' ? (
        <>
          <SectionHeader title={t('checker.resultsTitle')} />
          <Card variant="elevated" padding="md" style={styles.card}>
            <View style={styles.resultTop}>
              <Ionicons
                name={singleStatusIcon.name}
                size={26}
                color={singleStatusIcon.color}
              />
              <View style={styles.resultTitleWrap}>
                <AppText variant="h2">
                  {getSchemeText(activeScheme, 'title', language)}
                </AppText>
                <View style={styles.resultBadges}>
                  <Badge
                    label={t(`checker.status.${singleResult.status}`)}
                    variant={STATUS_BADGE_VARIANT[singleResult.status]}
                  />
                  <AppText variant="caption" color={colors.textSecondary} style={styles.scoreText}>
                    {t('checker.rulesScore')
                      .replace('{met}', String(singleResult.score.met))
                      .replace('{total}', String(singleResult.score.total))}
                  </AppText>
                </View>
              </View>
            </View>

            <ReasonList
              title={t('checker.matchedTitle')}
              items={singleResult.metReasons.map((key) => t(key))}
              icon="checkmark-circle-outline"
              iconColor={colors.success}
            />
            <ReasonList
              title={t('checker.gapsTitle')}
              items={singleResult.notMetReasons.map((key) => t(key))}
              icon="alert-circle-outline"
              iconColor={colors.primary}
            />
            <ReasonList
              title={t('checker.missingTitle')}
              items={singleResult.missingInfo.map((item) => t(item.reasonKey))}
              icon="help-circle-outline"
              iconColor={colors.soilBrown}
            />

            <Divider verticalSpacing="md" />
            <Button
              title={t('eligibility.openDetails')}
              variant="primary"
              size="sm"
              rightIcon="arrow-forward"
              onPress={() => openSchemeDetails(activeScheme)}
            />
          </Card>
        </>
      ) : (
        <>
          <SectionHeader title={t('checker.allResultsTitle')} />
          <View style={styles.allList}>
            {allResults.map(({ scheme, evaluation }) => {
              const iconCfg = STATUS_ICON[evaluation.status] || STATUS_ICON.needs_info;
              return (
                <Card key={scheme.id} variant="elevated" padding="md">
                  <View style={styles.resultTop}>
                    <Ionicons name={iconCfg.name} size={22} color={iconCfg.color} />
                    <View style={styles.resultTitleWrap}>
                      <AppText variant="h3">
                        {getSchemeText(scheme, 'title', language)}
                      </AppText>
                      <View style={styles.resultBadges}>
                        <Badge
                          label={t(`checker.status.${evaluation.status}`)}
                          variant={STATUS_BADGE_VARIANT[evaluation.status]}
                        />
                        <AppText variant="caption" color={colors.textSecondary} style={styles.scoreText}>
                          {t('checker.rulesScore')
                            .replace('{met}', String(evaluation.score.met))
                            .replace('{total}', String(evaluation.score.total))}
                        </AppText>
                      </View>
                    </View>
                  </View>

                  {evaluation.missingInfo.length > 0 ? (
                    <AppText variant="caption" color={colors.textSecondary} style={styles.compactMeta}>
                      {t('checker.missingTitle')}: {evaluation.missingInfo.length}
                    </AppText>
                  ) : null}
                  {evaluation.notMetReasons.length > 0 ? (
                    <AppText variant="caption" color={colors.primary} style={styles.compactMeta}>
                      {t(evaluation.notMetReasons[0])}
                    </AppText>
                  ) : null}

                  <Button
                    title={t('eligibility.openDetails')}
                    variant="outline"
                    size="sm"
                    rightIcon="arrow-forward"
                    onPress={() => openSchemeDetails(scheme)}
                    style={styles.allCardBtn}
                  />
                </Card>
              );
            })}
          </View>
        </>
      )}

      <Button
        title={t('eligibility.browseSchemes')}
        variant="secondary"
        onPress={() => navigation.navigate(ROUTES.SCHEMES)}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.sm + 4,
  },
  disclaimerCard: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: spacing.md,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: spacing.xs + 4,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  modeBtnActive: {
    backgroundColor: colors.primary,
  },
  modeLabel: {
    fontWeight: '700',
  },
  selectorLabel: {
    marginBottom: spacing.xs,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  card: {
    marginBottom: spacing.lg,
  },
  questionTitle: {
    marginBottom: spacing.sm,
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  resultTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  resultTitleWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  resultBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
  },
  scoreText: {
    fontWeight: '600',
  },
  reasonSection: {
    marginTop: spacing.md,
    gap: spacing.xs + 2,
  },
  reasonHeader: {
    marginBottom: 2,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs + 2,
  },
  reasonIcon: {
    marginTop: 1,
  },
  reasonText: {
    flex: 1,
  },
  allList: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  compactMeta: {
    marginTop: spacing.sm,
  },
  allCardBtn: {
    marginTop: spacing.md,
  },
});

export default EligibilityScreen;
