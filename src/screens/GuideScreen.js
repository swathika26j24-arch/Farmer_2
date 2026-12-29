import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Card,
  NavRow,
  ScreenContainer,
} from '../components';
import { getSchemeById, getSchemeList, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

export function GuideScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const topic = route?.params?.topic;
  const scheme = route?.params?.scheme || getSchemeById(route?.params?.schemeId);
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    setCompletedSteps({});
  }, [scheme?.id]);

  const steps = scheme ? getSchemeList(scheme, 'steps', language) : [];
  const documents = scheme ? getSchemeList(scheme, 'documents', language) : [];
  const doneCount = steps.filter((_, idx) => completedSteps[idx]).length;

  const toggleStep = (idx) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('guide.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('guide.subtitle')}
      </AppText>

      {scheme ? (
        <Card variant="cream" padding="md" style={styles.card}>
          <Badge label={t('guide.selectedSchemeLabel')} variant="terracotta" style={styles.badge} />
          <AppText variant="h2" style={styles.cardTitle}>
            {getSchemeText(scheme, 'title', language)}
          </AppText>
          <AppText variant="caption" color={colors.primary} style={styles.progressText}>
            {t('guide.progressLabel')
              .replace('{done}', String(doneCount))
              .replace('{total}', String(steps.length))}
          </AppText>
        </Card>
      ) : null}

      <Card variant="elevated" padding="lg" style={styles.card}>
        {topic === 'apply' ? (
          <Badge label={t('home.guides.applyTitle')} variant="wheat" style={styles.badge} />
        ) : null}
        <AppText variant="h2" style={styles.cardTitle}>
          {t('guide.topicApply')}
        </AppText>
        {steps.length > 0 ? (
          <View style={styles.checklist}>
            {steps.map((step, idx) => {
              const done = Boolean(completedSteps[idx]);
              return (
                <Pressable
                  key={`${idx}-${step}`}
                  onPress={() => toggleStep(idx)}
                  style={[styles.stepRow, done && styles.stepRowDone]}
                >
                  <Ionicons
                    name={done ? 'checkmark-circle' : 'ellipse-outline'}
                    size={20}
                    color={done ? colors.success : colors.primary}
                  />
                  <AppText variant="bodySmall" color={colors.soilBrown} style={styles.stepText}>
                    {idx + 1}. {step}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <AppText variant="bodySmall">{t('guide.topicApplyBody')}</AppText>
        )}
      </Card>

      <Card variant={topic === 'documents' ? 'cream' : 'elevated'} padding="lg" style={styles.card}>
        {topic === 'documents' ? (
          <Badge label={t('home.guides.docsTitle')} variant="terracotta" style={styles.badge} />
        ) : null}
        <AppText variant="h2" style={styles.cardTitle}>
          {t('guide.topicDocuments')}
        </AppText>
        {documents.length > 0 ? (
          <View style={styles.checklist}>
            {documents.map((doc, idx) => (
              <View key={`${idx}-${doc}`} style={styles.docRow}>
                <Ionicons name="document-text-outline" size={18} color={colors.primary} />
                <AppText variant="bodySmall" color={colors.soilBrown} style={styles.stepText}>
                  {doc}
                </AppText>
              </View>
            ))}
          </View>
        ) : (
          <AppText variant="bodySmall">{t('guide.topicDocumentsBody')}</AppText>
        )}
      </Card>

      <Card padding="none">
        <NavRow
          icon="checkmark-circle-outline"
          label={t('guide.checkEligibility')}
          onPress={() =>
            navigation.navigate(ROUTES.MAIN_TABS, {
              screen: ROUTES.ELIGIBILITY,
              params: scheme ? { schemeId: scheme.id, scheme } : undefined,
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
  card: {
    marginBottom: spacing.md,
  },
  badge: {
    marginBottom: spacing.sm,
  },
  cardTitle: {
    marginBottom: spacing.xs,
  },
  progressText: {
    fontWeight: '700',
  },
  checklist: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 2,
    gap: spacing.sm,
  },
  stepRowDone: {
    borderColor: colors.success,
    backgroundColor: colors.white,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  stepText: {
    flex: 1,
  },
});

export default GuideScreen;
