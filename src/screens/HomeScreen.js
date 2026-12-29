import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  IconBadge,
  NavRow,
  ScreenContainer,
  SearchBar,
  SectionHeader,
} from '../components';
import {
  GUIDE_SHORTCUTS,
  RECENT_ACTIVITY,
  SCHEME_CATEGORIES,
  appInfo,
  filterSchemes,
  getCategoryCount,
  getSchemeById,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES, useHistory } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  const { t, language } = useTranslation();
  const { history } = useHistory();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();
  const searchResults = useMemo(() => {
    if (!trimmedQuery) {
      return [];
    }
    return filterSchemes(trimmedQuery);
  }, [trimmedQuery]);

  const openSchemeDetails = (scheme) => {
    navigation.navigate(ROUTES.DETAILS, {
      schemeId: scheme.id,
      title: getSchemeText(scheme, 'title', language),
      scheme,
    });
  };

  const handleSearchSubmit = () => {
    if (!trimmedQuery) {
      return;
    }
    navigation.navigate(ROUTES.SCHEMES, {
      initialQuery: trimmedQuery,
    });
  };

  const handleCategoryPress = (category) => {
    navigation.navigate(ROUTES.SCHEMES, {
      categoryId: category.id,
      categoryTitle: t(category.labelKey),
    });
  };

  const handleActivityPress = (activity) => {
    if (activity.type === 'scheme' && activity.schemeId) {
      const scheme = getSchemeById(activity.schemeId);
      if (scheme) {
        openSchemeDetails(scheme);
        return;
      }
    }
    if (activity.type === 'compare') {
      navigation.navigate(ROUTES.COMPARE);
      return;
    }
    if (activity.type === 'eligibility') {
      navigation.navigate(ROUTES.ELIGIBILITY);
      return;
    }
    navigation.navigate(ROUTES.HISTORY);
  };

  const quickActions = [
    {
      key: 'eligibility',
      icon: 'checkmark-circle-outline',
      label: t('home.openEligibility'),
      route: ROUTES.ELIGIBILITY,
      iconVariant: 'primary',
    },
    {
      key: 'compare',
      icon: 'git-compare-outline',
      label: t('home.openCompare'),
      route: ROUTES.COMPARE,
      iconVariant: 'wheat',
    },
    {
      key: 'saved',
      icon: 'bookmark-outline',
      label: t('home.openSaved'),
      route: ROUTES.SAVED,
      iconVariant: 'soft',
    },
    {
      key: 'settings',
      icon: 'settings-outline',
      label: t('home.openSettings'),
      route: ROUTES.SETTINGS,
      iconVariant: 'cream',
    },
  ];

  const getCountLabel = (count) => {
    if (count === 1) {
      return t('home.schemeCountOne');
    }
    return t('home.schemeCountMany').replace('{count}', String(count));
  };

  const recentHistoryPreview = useMemo(() => history.slice(0, 3), [history]);

  const handleHistoryItemPress = (item) => {
    if (item.type === HISTORY_TYPES.COMPARE) {
      navigation.navigate(ROUTES.COMPARE);
      return;
    }
    const scheme = item.schemeId ? getSchemeById(item.schemeId) : null;
    if (item.type === HISTORY_TYPES.ELIGIBILITY_CHECK) {
      navigation.navigate(ROUTES.ELIGIBILITY, scheme ? { schemeId: scheme.id, scheme } : undefined);
      return;
    }
    if (item.type === HISTORY_TYPES.GUIDE_PROGRESS) {
      navigation.navigate(ROUTES.GUIDE, scheme ? { schemeId: scheme.id, scheme } : undefined);
      return;
    }
    if (scheme) {
      openSchemeDetails(scheme);
      return;
    }
    navigation.navigate(ROUTES.HISTORY);
  };

  const getHistoryItemMeta = (item) => {
    const scheme = item.schemeId ? getSchemeById(item.schemeId) : null;
    const schemeTitle = scheme ? getSchemeText(scheme, 'title', language) : '';
    let dateLabel = '';
    try {
      const d = new Date(item.timestamp);
      if (!Number.isNaN(d.getTime())) {
        dateLabel = d.toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-IN', {
          day: 'numeric',
          month: 'short',
        });
      }
    } catch {
      dateLabel = '';
    }
    if (item.type === HISTORY_TYPES.COMPARE) {
      const count = item.meta?.count || item.schemeIds?.length || 0;
      return {
        icon: 'git-compare-outline',
        iconVariant: 'wheat',
        label: t('history.typeCompare').replace('{count}', String(count)),
        description: dateLabel,
      };
    }
    if (item.type === HISTORY_TYPES.ELIGIBILITY_CHECK) {
      return {
        icon: 'checkmark-circle-outline',
        iconVariant: 'soft',
        label: schemeTitle || t('history.typeEligibility'),
        description: dateLabel ? `${t('history.typeEligibility')} · ${dateLabel}` : t('history.typeEligibility'),
      };
    }
    if (item.type === HISTORY_TYPES.GUIDE_PROGRESS) {
      const pct = item.meta?.percentage ?? 0;
      const pctText = t('history.typeGuide').replace('{percent}', String(pct));
      return {
        icon: 'book-outline',
        iconVariant: 'primary',
        label: schemeTitle || pctText,
        description: dateLabel ? `${pctText} · ${dateLabel}` : pctText,
      };
    }
    return {
      icon: 'document-text-outline',
      iconVariant: 'cream',
      label: schemeTitle || t('history.typeViewed'),
      description: dateLabel ? `${t('history.typeViewed')} · ${dateLabel}` : t('history.typeViewed'),
    };
  };

  return (
    <ScreenContainer scrollable>
      {/* Hero Banner */}
      <Card variant="accent" padding="lg" style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <IconBadge name="leaf" variant="wheat" size="md" />
          <Badge label={`${appInfo.name} v${appInfo.version}`} variant="wheat" />
        </View>
        <AppText variant="h1" color={colors.white} style={styles.heroTitle}>
          {t('home.welcome')}
        </AppText>
        <AppText variant="bodySmall" color={colors.harvestCream} style={styles.heroSubtitle}>
          {t('home.subtitle')}
        </AppText>
        <View style={styles.heroActions}>
          <Button
            title={t('home.openSchemes')}
            variant="secondary"
            size="sm"
            rightIcon="arrow-forward"
            fullWidth={false}
            onPress={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <Pressable
            onPress={() => navigation.navigate(ROUTES.PROFILE)}
            hitSlop={8}
            style={({ pressed }) => [styles.heroGhostBtn, pressed && styles.pressedFade]}
            accessibilityRole="button"
            accessibilityLabel={t('home.openProfile')}
          >
            <Ionicons name="person-circle-outline" size={18} color={colors.white} />
            <AppText variant="bodySmall" color={colors.white} style={styles.heroGhostText}>
              {t('home.openProfile')}
            </AppText>
          </Pressable>
        </View>
      </Card>

      {/* Search Bar & Live Results */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={handleSearchSubmit}
        placeholder={t('home.searchPlaceholder')}
        style={styles.searchBar}
      />

      {trimmedQuery ? (
        <Card padding="none" style={styles.searchResultsCard}>
          <View style={styles.resultsHeader}>
            <AppText variant="label" color={colors.soilBrown}>
              {t('home.searchResultsTitle')} ({searchResults.length})
            </AppText>
            <Pressable
              onPress={() => setSearchQuery('')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('home.clearSearch')}
            >
              <AppText variant="caption" color={colors.primary} style={styles.clearLink}>
                {t('home.clearSearch')}
              </AppText>
            </Pressable>
          </View>
          <Divider />
          {searchResults.length > 0 ? (
            <>
              {searchResults.slice(0, 4).map((scheme, index) => (
                <NavRow
                  key={scheme.id}
                  icon="document-text-outline"
                  iconVariant="cream"
                  label={getSchemeText(scheme, 'title', language)}
                  description={getSchemeText(scheme, 'benefit', language)}
                  showDivider={index < Math.min(searchResults.length, 4) - 1}
                  onPress={() => openSchemeDetails(scheme)}
                />
              ))}
              <Divider />
              <Pressable
                onPress={handleSearchSubmit}
                style={({ pressed }) => [styles.seeAllFooter, pressed && styles.pressedSurface]}
                accessibilityRole="button"
                accessibilityLabel={t('home.seeAllResults')}
              >
                <AppText variant="bodySmall" color={colors.primary} style={styles.seeAllText}>
                  {t('home.seeAllResults')}
                </AppText>
                <Ionicons name="arrow-forward" size={16} color={colors.primary} />
              </Pressable>
            </>
          ) : (
            <View style={styles.emptySearch}>
              <AppText variant="bodySmall" align="center" style={styles.emptyText}>
                {t('home.noSearchResults')}
              </AppText>
              <Button
                title={t('home.clearSearch')}
                variant="outline"
                size="sm"
                fullWidth={false}
                onPress={() => setSearchQuery('')}
              />
            </View>
          )}
        </Card>
      ) : null}

      {/* Quick Access Strip */}
      <View style={styles.quickGrid}>
        {quickActions.map((action) => (
          <Pressable
            key={action.key}
            onPress={() => navigation.navigate(action.route)}
            style={({ pressed }) => [styles.quickPill, pressed && styles.pressedSurface]}
            accessibilityRole="button"
            accessibilityLabel={action.label}
          >
            <IconBadge name={action.icon} variant={action.iconVariant} size="sm" />
            <AppText variant="caption" color={colors.soilBrown} style={styles.quickLabel} numberOfLines={1}>
              {action.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* Scheme Categories */}
      <SectionHeader
        title={t('home.categoriesTitle')}
        actionLabel={t('home.viewAll')}
        onActionPress={() => navigation.navigate(ROUTES.SCHEMES)}
      />
      <View style={styles.categoryGrid}>
        {SCHEME_CATEGORIES.map((category) => {
          const count = getCategoryCount(category.id);
          return (
            <Pressable
              key={category.id}
              onPress={() => handleCategoryPress(category)}
              style={({ pressed }) => [styles.categoryTile, pressed && styles.pressedSurface]}
              accessibilityRole="button"
              accessibilityLabel={t(category.labelKey)}
            >
              <IconBadge name={category.icon} variant={category.iconVariant} size="sm" round />
              <AppText
                variant="caption"
                color={colors.soilBrown}
                align="center"
                style={styles.categoryLabel}
                numberOfLines={1}
              >
                {t(category.labelKey)}
              </AppText>
              <AppText variant="caption" color={colors.textSecondary} align="center" style={styles.categoryCount}>
                {getCountLabel(count)}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {/* Recent Activity */}
      <SectionHeader
        title={t('home.recentActivityTitle')}
        actionLabel={t('home.viewAll')}
        onActionPress={() => navigation.navigate(ROUTES.HISTORY)}
      />
      <Card padding="none" style={styles.sectionCard}>
        {recentHistoryPreview.length > 0
          ? recentHistoryPreview.map((item, index) => {
              const meta = getHistoryItemMeta(item);
              return (
                <NavRow
                  key={item.id}
                  icon={meta.icon}
                  iconVariant={meta.iconVariant}
                  label={meta.label}
                  description={meta.description}
                  showDivider={index < recentHistoryPreview.length - 1}
                  onPress={() => handleHistoryItemPress(item)}
                />
              );
            })
          : RECENT_ACTIVITY.map((item, index) => (
              <NavRow
                key={item.id}
                icon={item.icon}
                iconVariant={item.iconVariant}
                label={t(item.titleKey)}
                description={t(item.timeKey)}
                showDivider={index < RECENT_ACTIVITY.length - 1}
                onPress={() => handleActivityPress(item)}
              />
            ))}
      </Card>

      {/* Guide Shortcuts */}
      <SectionHeader
        title={t('home.guidesTitle')}
        actionLabel={t('home.openGuide')}
        onActionPress={() => navigation.navigate(ROUTES.GUIDE)}
      />
      <View style={styles.guideGrid}>
        {GUIDE_SHORTCUTS.map((shortcut) => (
          <Pressable
            key={shortcut.id}
            onPress={() => navigation.navigate(shortcut.route, shortcut.params)}
            style={({ pressed }) => [styles.guideCard, pressed && styles.pressedSurface]}
          >
            <View style={styles.guideTop}>
              <IconBadge name={shortcut.icon} variant={shortcut.iconVariant} size="sm" />
              <Ionicons name="arrow-forward" size={16} color={colors.textSecondary} />
            </View>
            <AppText variant="h3" numberOfLines={2} style={styles.guideTitle}>
              {t(shortcut.titleKey)}
            </AppText>
            <AppText variant="caption" numberOfLines={2}>
              {t(shortcut.descKey)}
            </AppText>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginBottom: spacing.md,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm + 4,
  },
  heroTitle: {
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    marginBottom: spacing.md,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heroGhostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  heroGhostText: {
    fontWeight: '600',
  },
  searchBar: {
    marginBottom: spacing.md,
  },
  searchResultsCard: {
    marginBottom: spacing.md,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    backgroundColor: colors.secondarySoft,
  },
  clearLink: {
    fontWeight: '600',
  },
  seeAllFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 4,
    gap: spacing.xs,
    backgroundColor: colors.surface,
  },
  seeAllText: {
    fontWeight: '600',
  },
  emptySearch: {
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyText: {
    marginBottom: spacing.xs,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginBottom: spacing.lg,
  },
  quickPill: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    gap: spacing.sm,
    ...shadows.sm,
  },
  quickLabel: {
    flex: 1,
    fontWeight: '600',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginBottom: spacing.lg,
  },
  categoryTile: {
    width: '31.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
    gap: spacing.xs,
    ...shadows.sm,
  },
  categoryLabel: {
    fontWeight: '700',
    marginTop: 2,
  },
  categoryCount: {
    fontSize: 11,
  },
  sectionCard: {
    marginBottom: spacing.lg,
  },
  guideGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
    marginBottom: spacing.sm,
  },
  guideCard: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadows.sm,
  },
  guideTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  guideTitle: {
    marginBottom: spacing.xs,
  },
  pressedSurface: {
    backgroundColor: colors.secondarySoft,
  },
  pressedFade: {
    opacity: 0.8,
  },
});

export default HomeScreen;
