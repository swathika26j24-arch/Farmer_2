import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Card,
  DataStatusBadge,
  EmptyState,
  FilterChip,
  FilterSheetModal,
  NavRow,
  SchemeCard,
  SearchBar,
  SectionHeader,
} from '../components';
import {
  BENEFIT_TYPE_OPTIONS,
  GOVERNMENT_LEVEL_OPTIONS,
  SCHEMES_DATASET_META,
  SCHEME_CATEGORIES,
  STATE_OPTIONS,
  filterSchemes,
  getSchemeList,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import {
  DATA_ORIGIN,
  getSchemeDataOrigin,
  useOfflineData,
  useSavedSchemes,
} from '../services';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing } from '../theme';

export function SchemesScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const { isSaved, toggleSaved, savedIds } = useSavedSchemes();
  const { schemes: offlineSchemes, cachedAt, isCached, refreshLocalCache } = useOfflineData();

  const [query, setQuery] = useState(route?.params?.initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState(route?.params?.categoryId || null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedBenefitType, setSelectedBenefitType] = useState(null);
  const [selectedGovLevel, setSelectedGovLevel] = useState(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  useEffect(() => {
    if (route?.params?.categoryId !== undefined) {
      setSelectedCategory(route.params.categoryId);
    }
    if (route?.params?.initialQuery !== undefined) {
      setQuery(route.params.initialQuery);
    }
  }, [route?.params?.categoryId, route?.params?.initialQuery]);

  const categoryOptions = useMemo(
    () =>
      SCHEME_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: t(cat.labelKey),
        icon: cat.icon,
      })),
    [t]
  );

  const stateOptions = useMemo(
    () => STATE_OPTIONS.map((opt) => ({ id: opt.id, label: t(opt.labelKey) })),
    [t]
  );

  const benefitTypeOptions = useMemo(
    () => BENEFIT_TYPE_OPTIONS.map((opt) => ({ id: opt.id, label: t(opt.labelKey) })),
    [t]
  );

  const govLevelOptions = useMemo(
    () => GOVERNMENT_LEVEL_OPTIONS.map((opt) => ({ id: opt.id, label: t(opt.labelKey) })),
    [t]
  );

  const categoryMap = useMemo(() => {
    const map = {};
    SCHEME_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const schemes = useMemo(() => {
    const base = filterSchemes(query, selectedCategory, {
      stateCode: selectedState,
      benefitType: selectedBenefitType,
      governmentLevel: selectedGovLevel,
      savedOnly,
      savedIds,
    });
    if (offlineSchemes && offlineSchemes.length > 0) {
      const allowedIds = new Set(base.map((s) => s.id));
      return offlineSchemes.filter((s) => allowedIds.has(s.id));
    }
    return base;
  }, [
    query,
    selectedCategory,
    selectedState,
    selectedBenefitType,
    selectedGovLevel,
    savedOnly,
    savedIds,
    offlineSchemes,
  ]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedState ? 1 : 0) +
    (selectedBenefitType ? 1 : 0) +
    (selectedGovLevel ? 1 : 0) +
    (savedOnly ? 1 : 0);

  const hasAnyFilter = Boolean(query.trim() || activeFilterCount > 0);

  const activeChips = useMemo(() => {
    const chips = [];
    if (selectedCategory) {
      const match = categoryOptions.find((o) => o.id === selectedCategory);
      if (match) {
        chips.push({
          key: `cat-${match.id}`,
          label: match.label,
          onRemove: () => setSelectedCategory(null),
        });
      }
    }
    if (selectedState) {
      const match = stateOptions.find((o) => o.id === selectedState);
      if (match) {
        chips.push({
          key: `state-${match.id}`,
          label: match.label,
          onRemove: () => setSelectedState(null),
        });
      }
    }
    if (selectedBenefitType) {
      const match = benefitTypeOptions.find((o) => o.id === selectedBenefitType);
      if (match) {
        chips.push({
          key: `benefit-${match.id}`,
          label: match.label,
          onRemove: () => setSelectedBenefitType(null),
        });
      }
    }
    if (selectedGovLevel) {
      const match = govLevelOptions.find((o) => o.id === selectedGovLevel);
      if (match) {
        chips.push({
          key: `gov-${match.id}`,
          label: match.label,
          onRemove: () => setSelectedGovLevel(null),
        });
      }
    }
    if (savedOnly) {
      chips.push({
        key: 'saved-only',
        label: t('schemes.bookmarkedFilter'),
        onRemove: () => setSavedOnly(false),
      });
    }
    return chips;
  }, [
    benefitTypeOptions,
    categoryOptions,
    govLevelOptions,
    savedOnly,
    selectedBenefitType,
    selectedCategory,
    selectedGovLevel,
    selectedState,
    stateOptions,
    t,
  ]);

  const handleClearAll = useCallback(() => {
    setQuery('');
    setSelectedCategory(null);
    setSelectedState(null);
    setSelectedBenefitType(null);
    setSelectedGovLevel(null);
    setSavedOnly(false);
  }, []);

  const openDetails = useCallback(
    (scheme) => {
      navigation.navigate(ROUTES.DETAILS, {
        schemeId: scheme.id,
        title: getSchemeText(scheme, 'title', language),
        scheme,
      });
    },
    [navigation, language]
  );

  const resultsLabel =
    schemes.length === 1
      ? t('schemes.resultsCountOne')
      : t('schemes.resultsCountMany').replace('{count}', String(schemes.length));

  const applyButtonLabel =
    schemes.length === 1
      ? t('filters.showResultsOne')
      : t('filters.showResultsMany').replace('{count}', String(schemes.length));

  const renderSchemeItem = useCallback(
    ({ item }) => {
      const cat = categoryMap[item.category];
      const benefits = getSchemeList(item, 'benefits', language);
      const origin = getSchemeDataOrigin(item, isCached);
      const verificationDateLabel = item.verificationDate
        ? item.verificationDate
        : t('details.notVerifiedDate');

      return (
        <SchemeCard
          categoryLabel={cat ? t(cat.labelKey) : item.category}
          categoryIcon={cat?.icon}
          sampleLabel={
            origin === DATA_ORIGIN.VERIFIED
              ? t('offline.badgeVerified')
              : item.isSampleData
                ? getSchemeText(item, 'dataLabel', language)
                : t('offline.badgeCached')
          }
          title={getSchemeText(item, 'title', language)}
          summary={getSchemeText(item, 'summary', language)}
          benefitText={getSchemeText(item, 'benefit', language)}
          benefitHighlight={benefits[0]}
          stateLabel={`${getSchemeText(item, 'state', language)} · ${verificationDateLabel}`}
          documentsCount={item.documentsCount}
          documentsLabel={t('schemes.docsShort')}
          isBookmarked={isSaved(item.id)}
          onToggleBookmark={() => toggleSaved(item.id)}
          detailsLabel={t('schemes.openDetails')}
          compareLabel={t('schemes.openCompare')}
          onPressDetails={() => openDetails(item)}
          onPressCompare={() =>
            navigation.navigate(ROUTES.COMPARE, { schemeId: item.id, scheme: item })
          }
          style={styles.cardSpacing}
        />
      );
    },
    [categoryMap, isCached, isSaved, language, navigation, openDetails, t, toggleSaved]
  );

  const formattedCacheDate = useMemo(() => {
    if (!cachedAt) return t('offline.notCachedYet');
    try {
      const d = new Date(cachedAt);
      if (Number.isNaN(d.getTime())) return t('offline.notCachedYet');
      return d.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-IN', {
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
      });
    } catch {
      return t('offline.notCachedYet');
    }
  }, [cachedAt, language, t]);

  const listHeader = useMemo(
    () => (
      <View style={styles.listHeader}>
        <Card variant="cream" padding="sm" style={styles.noticeCard}>
          <View style={styles.statusBadgesRow}>
            <DataStatusBadge origin={DATA_ORIGIN.SAMPLE} />
            {isCached ? <DataStatusBadge origin={DATA_ORIGIN.CACHED} /> : null}
            <Pressable
              onPress={refreshLocalCache}
              hitSlop={8}
              style={styles.refreshBtn}
              accessibilityRole="button"
              accessibilityLabel={t('offline.refreshCache')}
            >
              <Ionicons name="refresh-outline" size={14} color={colors.primary} />
              <AppText variant="caption" color={colors.primary} style={styles.clearLink}>
                {t('offline.refreshCache')}
              </AppText>
            </Pressable>
          </View>
          <AppText variant="caption" color={colors.soilBrown}>
            {language === 'ta' ? SCHEMES_DATASET_META.disclaimerTa : SCHEMES_DATASET_META.disclaimer}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('offline.lastCachedLabel')}: {formattedCacheDate}
          </AppText>
        </Card>

        {activeChips.length > 0 ? (
          <View style={styles.activeChipsWrap}>
            {activeChips.map((chip) => (
              <FilterChip
                key={chip.key}
                label={chip.label}
                removable
                onPress={chip.onRemove}
              />
            ))}
          </View>
        ) : null}

        <View style={styles.resultsRow}>
          <AppText variant="caption" color={colors.textSecondary} style={styles.resultsText}>
            {resultsLabel}
          </AppText>
          {hasAnyFilter ? (
            <Pressable
              onPress={handleClearAll}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('filters.clearAll')}
            >
              <AppText variant="caption" color={colors.primary} style={styles.clearLink}>
                {t('filters.clearAll')}
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>
    ),
    [
      activeChips,
      formattedCacheDate,
      handleClearAll,
      hasAnyFilter,
      isCached,
      language,
      refreshLocalCache,
      resultsLabel,
      t,
    ]
  );

  const listFooter = useMemo(
    () => (
      <View style={styles.listFooter}>
        <SectionHeader title={t('screens.guide')} />
        <Card padding="none">
          <NavRow
            icon="book-outline"
            label={t('schemes.openGuide')}
            showDivider={false}
            onPress={() => navigation.navigate(ROUTES.GUIDE)}
          />
        </Card>
      </View>
    ),
    [navigation, t]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <View style={styles.controls}>
        <AppText variant="h1" style={styles.title}>
          {t('schemes.title')}
        </AppText>

        <View style={styles.searchRow}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder={t('home.searchPlaceholder')}
            style={styles.searchBar}
          />
          <Pressable
            onPress={() => setFilterModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={t('filters.sheetTitle')}
            accessibilityState={{ selected: activeFilterCount > 0 }}
            style={({ pressed }) => [
              styles.filterBtn,
              activeFilterCount > 0 && styles.filterBtnActive,
              pressed && styles.filterBtnPressed,
            ]}
          >
            <Ionicons
              name="options-outline"
              size={20}
              color={activeFilterCount > 0 ? colors.white : colors.primary}
            />
            {activeFilterCount > 0 ? (
              <View style={styles.filterCountBadge}>
                <AppText variant="caption" color={colors.soilBrown} style={styles.filterCountText}>
                  {activeFilterCount}
                </AppText>
              </View>
            ) : null}
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <FilterChip
            label={t('schemes.allCategories')}
            active={!hasAnyFilter}
            onPress={handleClearAll}
          />
          <FilterChip
            label={`${t('schemes.bookmarkedFilter')} (${savedIds.length})`}
            icon={savedOnly ? 'bookmark' : 'bookmark-outline'}
            active={savedOnly}
            onPress={() => setSavedOnly((prev) => !prev)}
          />
          {categoryOptions.map((cat) => (
            <FilterChip
              key={cat.id}
              label={cat.label}
              active={selectedCategory === cat.id}
              onPress={() =>
                setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
              }
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={schemes}
        keyExtractor={(item) => item.id}
        renderItem={renderSchemeItem}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        ListEmptyComponent={
          <EmptyState
            icon={savedOnly && schemes.length === 0 ? 'bookmark-outline' : 'search-outline'}
            title={
              savedOnly && !query.trim() && !selectedCategory && !selectedState && !selectedBenefitType && !selectedGovLevel
                ? t('saved.emptyTitle')
                : t('schemes.noMatchesTitle')
            }
            description={
              savedOnly && !query.trim() && !selectedCategory && !selectedState && !selectedBenefitType && !selectedGovLevel
                ? t('saved.emptyDescription')
                : t('schemes.noMatches')
            }
            actionLabel={hasAnyFilter ? t('filters.clearAll') : null}
            onActionPress={hasAnyFilter ? handleClearAll : undefined}
            style={styles.emptyState}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <FilterSheetModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        title={t('filters.sheetTitle')}
        closeLabel={t('common.close')}
        allLabel={t('filters.all')}
        clearAllLabel={t('filters.clearAll')}
        applyLabel={applyButtonLabel}
        categoryTitle={t('filters.categoryTitle')}
        stateTitle={t('filters.stateTitle')}
        benefitTypeTitle={t('filters.benefitTypeTitle')}
        governmentLevelTitle={t('filters.govLevelTitle')}
        categoryOptions={categoryOptions}
        stateOptions={stateOptions}
        benefitTypeOptions={benefitTypeOptions}
        governmentLevelOptions={govLevelOptions}
        selectedCategory={selectedCategory}
        selectedState={selectedState}
        selectedBenefitType={selectedBenefitType}
        selectedGovernmentLevel={selectedGovLevel}
        onSelectCategory={setSelectedCategory}
        onSelectState={setSelectedState}
        onSelectBenefitType={setSelectedBenefitType}
        onSelectGovernmentLevel={setSelectedGovLevel}
        onClearAll={handleClearAll}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  controls: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
  },
  title: {
    marginBottom: spacing.sm,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm + 4,
  },
  searchBar: {
    flex: 1,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  filterBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterBtnPressed: {
    opacity: 0.85,
  },
  filterCountBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.goldenWheat,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterCountText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '700',
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.sm + 4,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  listHeader: {
    marginBottom: spacing.sm + 2,
  },
  noticeCard: {
    marginBottom: spacing.sm + 2,
    gap: spacing.xs,
  },
  statusBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 'auto',
  },
  activeChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    marginBottom: spacing.sm + 2,
  },
  resultsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  resultsText: {
    fontWeight: '600',
  },
  clearLink: {
    fontWeight: '700',
  },
  cardSpacing: {
    marginBottom: spacing.md,
  },
  emptyState: {
    marginVertical: spacing.md,
  },
  listFooter: {
    marginTop: spacing.sm,
  },
});

export default SchemesScreen;
