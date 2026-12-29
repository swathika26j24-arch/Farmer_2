import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Card,
  EmptyState,
  NavRow,
  SchemeCard,
  SearchBar,
  SectionHeader,
} from '../components';
import {
  SCHEMES_DATASET_META,
  SCHEME_CATEGORIES,
  filterSchemes,
  getSchemeList,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { useSavedSchemes } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

const BOOKMARKED_FILTER_ID = '__saved__';

export function SchemesScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const { isSaved, toggleSaved, savedIds } = useSavedSchemes();
  const [query, setQuery] = useState(route?.params?.initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState(route?.params?.categoryId || null);

  useEffect(() => {
    if (route?.params?.categoryId !== undefined) {
      setSelectedCategory(route.params.categoryId);
    }
    if (route?.params?.initialQuery !== undefined) {
      setQuery(route.params.initialQuery);
    }
  }, [route?.params?.categoryId, route?.params?.initialQuery]);

  const categoryMap = useMemo(() => {
    const map = {};
    SCHEME_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const schemes = useMemo(() => {
    if (selectedCategory === BOOKMARKED_FILTER_ID) {
      return filterSchemes(query, null).filter((item) => savedIds.includes(item.id));
    }
    return filterSchemes(query, selectedCategory);
  }, [query, selectedCategory, savedIds]);

  const hasFilters = Boolean(query.trim() || selectedCategory !== null);

  const handleClearFilters = useCallback(() => {
    setQuery('');
    setSelectedCategory(null);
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

  const renderSchemeItem = useCallback(
    ({ item }) => {
      const cat = categoryMap[item.category];
      const benefits = getSchemeList(item, 'benefits', language);

      return (
        <SchemeCard
          categoryLabel={cat ? t(cat.labelKey) : item.category}
          categoryIcon={cat?.icon}
          sampleLabel={item.isSampleData ? getSchemeText(item, 'dataLabel', language) : null}
          title={getSchemeText(item, 'title', language)}
          summary={getSchemeText(item, 'summary', language)}
          benefitText={getSchemeText(item, 'benefit', language)}
          benefitHighlight={benefits[0]}
          stateLabel={getSchemeText(item, 'state', language)}
          documentsCount={item.documentsCount}
          documentsLabel={t('schemes.docsShort')}
          isBookmarked={isSaved(item.id)}
          onToggleBookmark={() => toggleSaved(item.id)}
          detailsLabel={t('schemes.openDetails')}
          compareLabel={t('schemes.openCompare')}
          onPressDetails={() => openDetails(item)}
          onPressCompare={() => navigation.navigate(ROUTES.COMPARE)}
          style={styles.cardSpacing}
        />
      );
    },
    [categoryMap, isSaved, language, navigation, openDetails, t, toggleSaved]
  );

  const listHeader = useMemo(
    () => (
      <View style={styles.listHeader}>
        <Card variant="cream" padding="sm" style={styles.noticeCard}>
          <View style={styles.noticeHeader}>
            <Ionicons name="information-circle-outline" size={18} color={colors.primary} />
            <AppText variant="label" color={colors.primary}>
              {t('schemes.sampleBannerTitle')}
            </AppText>
          </View>
          <AppText variant="caption" color={colors.soilBrown}>
            {language === 'ta' ? SCHEMES_DATASET_META.disclaimerTa : SCHEMES_DATASET_META.disclaimer}
          </AppText>
        </Card>

        <View style={styles.resultsRow}>
          <AppText variant="caption" color={colors.textSecondary} style={styles.resultsText}>
            {resultsLabel}
          </AppText>
          {hasFilters ? (
            <Pressable onPress={handleClearFilters} hitSlop={8}>
              <AppText variant="caption" color={colors.primary} style={styles.clearLink}>
                {t('schemes.clearFilters')}
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>
    ),
    [handleClearFilters, hasFilters, language, resultsLabel, t]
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
      {/* Fixed search & category controls keep TextInput focus smooth */}
      <View style={styles.controls}>
        <AppText variant="h1" style={styles.title}>
          {t('schemes.title')}
        </AppText>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={t('home.searchPlaceholder')}
          style={styles.searchBar}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <Pressable
            onPress={() => setSelectedCategory(null)}
            style={[styles.chip, selectedCategory === null && styles.chipActive]}
          >
            <AppText
              variant="caption"
              color={selectedCategory === null ? colors.white : colors.soilBrown}
              style={styles.chipText}
            >
              {t('schemes.allCategories')}
            </AppText>
          </Pressable>

          <Pressable
            onPress={() =>
              setSelectedCategory(
                selectedCategory === BOOKMARKED_FILTER_ID ? null : BOOKMARKED_FILTER_ID
              )
            }
            style={[
              styles.chip,
              styles.chipWithIcon,
              selectedCategory === BOOKMARKED_FILTER_ID && styles.chipActive,
            ]}
          >
            <Ionicons
              name={selectedCategory === BOOKMARKED_FILTER_ID ? 'bookmark' : 'bookmark-outline'}
              size={13}
              color={selectedCategory === BOOKMARKED_FILTER_ID ? colors.white : colors.primary}
            />
            <AppText
              variant="caption"
              color={selectedCategory === BOOKMARKED_FILTER_ID ? colors.white : colors.soilBrown}
              style={styles.chipText}
            >
              {t('schemes.bookmarkedFilter')} ({savedIds.length})
            </AppText>
          </Pressable>

          {SCHEME_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <Pressable
                key={category.id}
                onPress={() => setSelectedCategory(active ? null : category.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <AppText
                  variant="caption"
                  color={active ? colors.white : colors.soilBrown}
                  style={styles.chipText}
                >
                  {t(category.labelKey)}
                </AppText>
              </Pressable>
            );
          })}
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
            icon={selectedCategory === BOOKMARKED_FILTER_ID ? 'bookmark-outline' : 'search-outline'}
            title={
              selectedCategory === BOOKMARKED_FILTER_ID
                ? t('saved.emptyTitle')
                : t('schemes.noMatchesTitle')
            }
            description={
              selectedCategory === BOOKMARKED_FILTER_ID
                ? t('saved.emptyDescription')
                : t('schemes.noMatches')
            }
            actionLabel={hasFilters ? t('schemes.clearFilters') : null}
            onActionPress={hasFilters ? handleClearFilters : undefined}
            style={styles.emptyState}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
  searchBar: {
    marginBottom: spacing.sm + 4,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.sm + 4,
  },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
  },
  chipWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontWeight: '600',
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
    marginBottom: spacing.sm + 4,
    gap: spacing.xs,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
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
