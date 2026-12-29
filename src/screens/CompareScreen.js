import React, { useEffect } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  EmptyState,
  FilterChip,
  ScreenContainer,
  SectionHeader,
} from '../components';
import {
  SCHEMES,
  getSchemeById,
  getSchemeList,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { useCompareSchemes, useHistory } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

const COLUMN_WIDTH = 228;

function ComparisonSection({ label, icon, schemes, renderCell }) {
  return (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionTitleRow}>
        <Ionicons name={icon} size={15} color={colors.primary} />
        <AppText variant="label" color={colors.primary}>
          {label}
        </AppText>
      </View>
      <View style={styles.cellsRow}>
        {schemes.map((scheme, colIdx) => (
          <View
            key={`${label}-${scheme.id}`}
            style={[
              styles.cell,
              colIdx < schemes.length - 1 && styles.cellBorderRight,
            ]}
          >
            {renderCell(scheme)}
          </View>
        ))}
      </View>
    </View>
  );
}

export function CompareScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const {
    compareIds,
    maxCount,
    isLoaded,
    isInCompare,
    addToCompare,
    removeFromCompare,
    toggleCompare,
    clearCompare,
  } = useCompareSchemes();
  const { recordComparison } = useHistory();

  useEffect(() => {
    const incomingId = route?.params?.schemeId || route?.params?.scheme?.id;
    if (isLoaded && incomingId && !isInCompare(incomingId)) {
      const result = addToCompare(incomingId);
      if (!result.added && result.reason === 'full') {
        Alert.alert(t('compare.limitReachedTitle'), t('compare.limitReached'));
      }
    }
    // Only react to incoming navigation params or initial hydration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route?.params?.schemeId, isLoaded]);

  const selectedSchemes = compareIds
    .map((id) => getSchemeById(id))
    .filter(Boolean);

  const handleToggleScheme = (schemeId) => {
    const wasIn = isInCompare(schemeId);
    const res = toggleCompare(schemeId);
    if (res.action === 'full') {
      Alert.alert(t('compare.limitReachedTitle'), t('compare.limitReached'));
      return;
    }
    if (!wasIn && res.action === 'added') {
      const nextIds = [...compareIds, schemeId];
      if (nextIds.length >= 2) {
        recordComparison(nextIds);
      }
    }
  };

  const openDetails = (scheme) => {
    navigation.navigate(ROUTES.DETAILS, {
      schemeId: scheme.id,
      title: getSchemeText(scheme, 'title', language),
      scheme,
    });
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('compare.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('compare.subtitle')}
      </AppText>

      {/* Count & Clear Bar */}
      <View style={styles.toolbar}>
        <Badge
          label={t('compare.countBadge')
            .replace('{count}', String(selectedSchemes.length))
            .replace('{max}', String(maxCount))}
          variant={selectedSchemes.length === maxCount ? 'terracotta' : 'wheat'}
        />
        {selectedSchemes.length > 0 ? (
          <Pressable onPress={clearCompare} hitSlop={8} style={styles.clearBtn}>
            <Ionicons name="trash-outline" size={16} color={colors.primary} />
            <AppText variant="caption" color={colors.primary} style={styles.clearText}>
              {t('compare.clearComparison')}
            </AppText>
          </Pressable>
        ) : null}
      </View>

      {/* Add / Remove Chips */}
      <SectionHeader title={t('compare.addSchemesTitle')} />
      <Card variant="elevated" padding="md" style={styles.pickerCard}>
        <View style={styles.chipsWrap}>
          {SCHEMES.map((scheme) => {
            const active = isInCompare(scheme.id);
            return (
              <FilterChip
                key={scheme.id}
                label={getSchemeText(scheme, 'badge', language).replace(/^Sample · |^மாதிரி · /, '')}
                icon={active ? 'checkmark-circle' : 'add-circle-outline'}
                active={active}
                onPress={() => handleToggleScheme(scheme.id)}
              />
            );
          })}
        </View>
        {selectedSchemes.length === maxCount ? (
          <AppText variant="caption" color={colors.primary} style={styles.limitNote}>
            {t('compare.limitReached')}
          </AppText>
        ) : selectedSchemes.length === 1 ? (
          <AppText variant="caption" color={colors.textSecondary} style={styles.limitNote}>
            {t('compare.addOneMoreHint')}
          </AppText>
        ) : null}
      </Card>

      {/* Comparison Matrix or Empty State */}
      {selectedSchemes.length === 0 ? (
        <EmptyState
          icon="git-compare-outline"
          title={t('compare.emptyTitle')}
          description={t('compare.emptyDescription')}
          actionLabel={t('compare.openSchemes')}
          onActionPress={() =>
            navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })
          }
          style={styles.emptyCard}
        />
      ) : (
        <>
          {selectedSchemes.length > 1 ? (
            <AppText variant="caption" color={colors.textSecondary} style={styles.swipeHint}>
              {t('compare.swipeHint')}
            </AppText>
          ) : null}

          <Card variant="elevated" padding="none" style={styles.matrixCard}>
            <ScrollView horizontal showsHorizontalScrollIndicator>
              <View>
                {/* Scheme Column Headers */}
                <View style={styles.headerRow}>
                  {selectedSchemes.map((scheme, colIdx) => (
                    <View
                      key={`head-${scheme.id}`}
                      style={[
                        styles.headerCell,
                        colIdx < selectedSchemes.length - 1 && styles.cellBorderRight,
                      ]}
                    >
                      <View style={styles.headerTop}>
                        <Badge
                          label={getSchemeText(scheme, 'badge', language)}
                          variant="wheat"
                        />
                        <Pressable
                          onPress={() => removeFromCompare(scheme.id)}
                          hitSlop={8}
                          accessibilityRole="button"
                          accessibilityLabel={t('compare.removeLabel')}
                          style={styles.removeBtn}
                        >
                          <Ionicons name="close" size={16} color={colors.soilBrown} />
                        </Pressable>
                      </View>
                      <AppText variant="h3" style={styles.headerTitle} numberOfLines={2}>
                        {getSchemeText(scheme, 'title', language)}
                      </AppText>
                      <Button
                        title={t('compare.openDetails')}
                        variant="outline"
                        size="sm"
                        onPress={() => openDetails(scheme)}
                        style={styles.headerBtn}
                      />
                    </View>
                  ))}
                </View>

                <Divider />

                {/* Benefits */}
                <ComparisonSection
                  label={t('compare.rowBenefits')}
                  icon="gift-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => {
                    const benefits = getSchemeList(scheme, 'benefits', language);
                    return (
                      <View style={styles.listStack}>
                        {benefits.map((item, i) => (
                          <AppText key={i} variant="caption" color={colors.soilBrown}>
                            • {item}
                          </AppText>
                        ))}
                      </View>
                    );
                  }}
                />

                <Divider />

                {/* Eligibility */}
                <ComparisonSection
                  label={t('compare.rowEligibility')}
                  icon="checkmark-circle-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => {
                    const criteria = getSchemeList(scheme, 'eligibility', language);
                    return (
                      <View style={styles.listStack}>
                        {criteria.map((item, i) => (
                          <AppText key={i} variant="caption" color={colors.soilBrown}>
                            • {item}
                          </AppText>
                        ))}
                      </View>
                    );
                  }}
                />

                <Divider />

                {/* Documents */}
                <ComparisonSection
                  label={t('compare.rowDocuments')}
                  icon="document-text-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => {
                    const docs = getSchemeList(scheme, 'documents', language);
                    return (
                      <View style={styles.listStack}>
                        <Badge
                          label={`${docs.length} ${t('schemes.docsShort')}`}
                          variant="cream"
                        />
                        {docs.map((item, i) => (
                          <AppText key={i} variant="caption" color={colors.soilBrown}>
                            • {item}
                          </AppText>
                        ))}
                      </View>
                    );
                  }}
                />

                <Divider />

                {/* Application Steps */}
                <ComparisonSection
                  label={t('compare.rowSteps')}
                  icon="list-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => {
                    const steps = getSchemeList(scheme, 'steps', language);
                    return (
                      <View style={styles.listStack}>
                        {steps.map((item, i) => (
                          <AppText key={i} variant="caption" color={colors.soilBrown}>
                            {i + 1}. {item}
                          </AppText>
                        ))}
                      </View>
                    );
                  }}
                />

                <Divider />

                {/* State / Coverage */}
                <ComparisonSection
                  label={t('compare.rowState')}
                  icon="location-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => (
                    <AppText variant="caption" color={colors.soilBrown} style={styles.boldCaption}>
                      {getSchemeText(scheme, 'state', language)}
                    </AppText>
                  )}
                />

                <Divider />

                {/* Verification Status */}
                <ComparisonSection
                  label={t('compare.rowStatus')}
                  icon="shield-outline"
                  schemes={selectedSchemes}
                  renderCell={(scheme) => (
                    <Badge
                      label={getSchemeText(scheme, 'verificationStatus', language)}
                      variant="cream"
                    />
                  )}
                />
              </View>
            </ScrollView>
          </Card>

          <Button
            title={t('compare.clearComparison')}
            variant="outline"
            leftIcon="trash-outline"
            onPress={clearCompare}
            style={styles.bottomBtn}
          />
        </>
      )}

      <Button
        title={t('compare.openSchemes')}
        variant="secondary"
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
    marginBottom: spacing.md,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  clearText: {
    fontWeight: '700',
  },
  pickerCard: {
    marginBottom: spacing.md,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  limitNote: {
    marginTop: spacing.sm + 2,
    fontWeight: '600',
  },
  emptyCard: {
    marginBottom: spacing.lg,
  },
  swipeHint: {
    marginBottom: spacing.xs + 2,
    fontWeight: '600',
  },
  matrixCard: {
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: colors.secondarySoft,
  },
  headerCell: {
    width: COLUMN_WIDTH,
    padding: spacing.md,
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  removeBtn: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    minHeight: 46,
  },
  headerBtn: {
    marginTop: 2,
  },
  sectionBlock: {
    backgroundColor: colors.surface,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  cellsRow: {
    flexDirection: 'row',
  },
  cell: {
    width: COLUMN_WIDTH,
    padding: spacing.md,
  },
  cellBorderRight: {
    borderRightWidth: 1,
    borderRightColor: colors.divider,
  },
  listStack: {
    gap: spacing.xs + 2,
  },
  boldCaption: {
    fontWeight: '600',
  },
  bottomBtn: {
    marginBottom: spacing.sm,
  },
});

export default CompareScreen;
