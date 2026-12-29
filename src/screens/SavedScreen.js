import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Card,
  DataStatusBadge,
  EmptyState,
  NavRow,
  SchemeCard,
  SearchBar,
} from '../components';
import {
  SCHEME_CATEGORIES,
  filterSchemes,
  getSchemeList,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { DATA_ORIGIN, useOfflineData, useSavedSchemes } from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function SavedScreen({ navigation }) {
  const { t, language } = useTranslation();
  const { savedIds, isLoaded, isSaved, removeScheme, clearSaved, restoreSaved } =
    useSavedSchemes();
  const { cachedAt, isCached } = useOfflineData();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const categoryMap = useMemo(() => {
    const map = {};
    SCHEME_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const allSavedSchemes = useMemo(
    () =>
      filterSchemes('', null, {
        savedOnly: true,
        savedIds,
      }).sort((a, b) => savedIds.indexOf(a.id) - savedIds.indexOf(b.id)),
    [savedIds]
  );

  const visibleSchemes = useMemo(() => {
    if (!query.trim()) {
      return allSavedSchemes;
    }
    return filterSchemes(query, null, {
      savedOnly: true,
      savedIds,
    }).sort((a, b) => savedIds.indexOf(a.id) - savedIds.indexOf(b.id));
  }, [allSavedSchemes, query, savedIds]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await restoreSaved();
    setRefreshing(false);
  }, [restoreSaved]);

  const handleClearAll = useCallback(() => {
    Alert.alert(t('saved.clearConfirmTitle'), t('saved.clearConfirmBody'), [
      { text: t('saved.cancel'), style: 'cancel' },
      {
        text: t('saved.clearAll'),
        style: 'destructive',
        onPress: () => {
          clearSaved();
          setQuery('');
        },
      },
    ]);
  }, [clearSaved, t]);

  const openDetails = useCallback(
    (scheme) => {
      navigation.navigate(ROUTES.DETAILS, {
        schemeId: scheme.id,
        title: getSchemeText(scheme, 'title', language),
        scheme,
      });
    },
    [language, navigation]
  );

  const countLabel =
    allSavedSchemes.length === 1
      ? t('saved.countOne')
      : t('saved.countMany').replace('{count}', String(allSavedSchemes.length));

  const renderItem = useCallback(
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
          onToggleBookmark={() => removeScheme(item.id)}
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
    [categoryMap, isSaved, language, navigation, openDetails, removeScheme, t]
  );

  const listFooter = useMemo(
    () => (
      <Card padding="none" style={styles.footerCard}>
        <NavRow
          icon="time-outline"
          label={t('saved.openHistory')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.HISTORY)}
        />
      </Card>
    ),
    [navigation, t]
  );

  const isSearching = Boolean(query.trim());

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      {/* Fixed header & search bar keep TextInput focus smooth */}
      <View style={styles.controls}>
        <AppText variant="h1" style={styles.title}>
          {t('saved.title')}
        </AppText>
        <AppText variant="bodySmall" style={styles.subtitle}>
          {t('saved.subtitle')}
        </AppText>

        {isCached ? (
          <Card variant="cream" padding="sm" style={styles.offlineCard}>
            <View style={styles.offlineRow}>
              <DataStatusBadge origin={DATA_ORIGIN.CACHED} />
              {cachedAt ? (
                <AppText variant="caption" color={colors.textSecondary} style={styles.offlineDate}>
                  {new Date(cachedAt).toLocaleDateString(
                    language === 'ta' ? 'ta-IN' : 'en-IN',
                    { day: 'numeric', month: 'short', year: 'numeric' }
                  )}
                </AppText>
              ) : null}
            </View>
            <AppText variant="caption" color={colors.soilBrown}>
              {t('offline.savedOfflineNote')}
            </AppText>
          </Card>
        ) : null}

        {allSavedSchemes.length > 0 ? (
          <>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder={t('saved.searchPlaceholder')}
              style={styles.searchBar}
            />
            <View style={styles.toolbar}>
              <AppText variant="caption" color={colors.textSecondary} style={styles.countText}>
                {countLabel}
              </AppText>
              <Pressable onPress={handleClearAll} hitSlop={8} style={styles.clearBtn}>
                <Ionicons name="trash-outline" size={15} color={colors.primary} />
                <AppText variant="caption" color={colors.primary} style={styles.clearText}>
                  {t('saved.clearAll')}
                </AppText>
              </Pressable>
            </View>
          </>
        ) : null}
      </View>

      {!isLoaded ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="small" color={colors.primary} />
          <AppText variant="caption" color={colors.textSecondary}>
            {t('saved.loading')}
          </AppText>
        </View>
      ) : (
        <FlatList
          data={visibleSchemes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListFooterComponent={listFooter}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            isSearching ? (
              <EmptyState
                icon="search-outline"
                title={t('saved.noSearchTitle')}
                description={t('saved.noSearchDescription')}
                actionLabel={t('saved.clearSearch')}
                onActionPress={() => setQuery('')}
                style={styles.emptyState}
              />
            ) : (
              <EmptyState
                icon="bookmark-outline"
                title={t('saved.emptyTitle')}
                description={t('saved.emptyDescription')}
                actionLabel={t('saved.browseSchemes')}
                onActionPress={() => navigation.navigate(ROUTES.SCHEMES)}
                style={styles.emptyState}
              />
            )
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    paddingBottom: spacing.xs,
    backgroundColor: colors.background,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.sm + 4,
  },
  offlineCard: {
    marginBottom: spacing.sm + 4,
    gap: spacing.xs,
  },
  offlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  offlineDate: {
    fontWeight: '600',
  },
  searchBar: {
    marginBottom: spacing.sm,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xs,
  },
  countText: {
    fontWeight: '600',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  clearText: {
    fontWeight: '700',
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  cardSpacing: {
    marginBottom: spacing.md,
  },
  emptyState: {
    marginVertical: spacing.md,
  },
  footerCard: {
    marginTop: spacing.sm,
  },
});

export default SavedScreen;
