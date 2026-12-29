import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  Card,
  EmptyState,
  NavRow,
  SchemeCard,
} from '../components';
import {
  SCHEMES,
  SCHEME_CATEGORIES,
  getSchemeList,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { useSavedSchemes } from '../services';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function SavedScreen({ navigation }) {
  const { t, language } = useTranslation();
  const { savedIds, isSaved, toggleSaved } = useSavedSchemes();

  const categoryMap = useMemo(() => {
    const map = {};
    SCHEME_CATEGORIES.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const savedSchemes = useMemo(
    () =>
      savedIds
        .map((id) => SCHEMES.find((scheme) => scheme.id === id))
        .filter(Boolean),
    [savedIds]
  );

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
    [categoryMap, isSaved, language, navigation, openDetails, t, toggleSaved]
  );

  const listHeader = useMemo(
    () => (
      <View style={styles.header}>
        <AppText variant="h1" style={styles.title}>
          {t('saved.title')}
        </AppText>
        <AppText variant="bodySmall">{t('saved.subtitle')}</AppText>
      </View>
    ),
    [t]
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

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <FlatList
        data={savedSchemes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        ListEmptyComponent={
          <EmptyState
            icon="bookmark-outline"
            title={t('saved.emptyTitle')}
            description={t('saved.emptyDescription')}
            actionLabel={t('saved.browseSchemes')}
            onActionPress={() => navigation.navigate(ROUTES.SCHEMES)}
            style={styles.emptyState}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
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
