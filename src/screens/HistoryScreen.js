import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  EmptyState,
  FilterChip,
  IconBadge,
} from '../components';
import { getSchemeById, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES, useHistory } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing } from '../theme';

function formatActivityDate(isoString, language) {
  if (!isoString) {
    return '';
  }
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
      return '';
    }
    const locale = language === 'ta' ? 'ta-IN' : 'en-IN';
    return date.toLocaleString(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return isoString.slice(0, 10);
  }
}

const TYPE_META = {
  [HISTORY_TYPES.VIEW_SCHEME]: {
    icon: 'document-text-outline',
    iconVariant: 'cream',
    badgeVariant: 'cream',
  },
  [HISTORY_TYPES.ELIGIBILITY_CHECK]: {
    icon: 'checkmark-circle-outline',
    iconVariant: 'soft',
    badgeVariant: 'wheat',
  },
  [HISTORY_TYPES.COMPARE]: {
    icon: 'git-compare-outline',
    iconVariant: 'wheat',
    badgeVariant: 'terracotta',
  },
  [HISTORY_TYPES.GUIDE_PROGRESS]: {
    icon: 'book-outline',
    iconVariant: 'primary',
    badgeVariant: 'soft',
  },
};

export function HistoryScreen({ navigation }) {
  const { t, language } = useTranslation();
  const { history, removeHistoryItem, clearHistory, restoreHistory } = useHistory();
  const [filterType, setFilterType] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const filterOptions = useMemo(
    () => [
      { id: 'all', label: t('history.filterAll') },
      { id: HISTORY_TYPES.VIEW_SCHEME, label: t('history.filterViewed') },
      { id: HISTORY_TYPES.ELIGIBILITY_CHECK, label: t('history.filterEligibility') },
      { id: HISTORY_TYPES.COMPARE, label: t('history.filterCompare') },
      { id: HISTORY_TYPES.GUIDE_PROGRESS, label: t('history.filterGuide') },
    ],
    [t]
  );

  const filteredHistory = useMemo(() => {
    if (filterType === 'all') {
      return history;
    }
    return history.filter((item) => item.type === filterType);
  }, [filterType, history]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await restoreHistory();
    setRefreshing(false);
  }, [restoreHistory]);

  const handleClearAll = useCallback(() => {
    Alert.alert(t('history.clearConfirmTitle'), t('history.clearConfirmBody'), [
      { text: t('history.cancel'), style: 'cancel' },
      {
        text: t('history.clearAll'),
        style: 'destructive',
        onPress: () => {
          clearHistory();
          setFilterType('all');
        },
      },
    ]);
  }, [clearHistory, t]);

  const getEntryText = useCallback(
    (item) => {
      if (item.type === HISTORY_TYPES.COMPARE) {
        const count = item.meta?.count || item.schemeIds?.length || 0;
        const names = (item.schemeIds || [])
          .map((id) => getSchemeById(id))
          .filter(Boolean)
          .map((s) => getSchemeText(s, 'badge', language).replace(/^Sample · |^மாதிரி · /, ''))
          .join(' · ');
        return {
          title: t('history.typeCompare').replace('{count}', String(count)),
          subtitle: names || '',
        };
      }
      const scheme = item.schemeId ? getSchemeById(item.schemeId) : null;
      const schemeTitle = scheme ? getSchemeText(scheme, 'title', language) : '';
      if (item.type === HISTORY_TYPES.ELIGIBILITY_CHECK) {
        const statusKey = item.meta?.status ? `checker.status.${item.meta.status}` : null;
        return {
          title: t('history.typeEligibility'),
          subtitle: statusKey ? `${schemeTitle} · ${t(statusKey)}` : schemeTitle,
        };
      }
      if (item.type === HISTORY_TYPES.GUIDE_PROGRESS) {
        const pct = item.meta?.percentage ?? 0;
        return {
          title: t('history.typeGuide').replace('{percent}', String(pct)),
          subtitle: schemeTitle,
        };
      }
      return {
        title: t('history.typeViewed'),
        subtitle: schemeTitle,
      };
    },
    [language, t]
  );

  const handleOpenItem = useCallback(
    (item) => {
      if (item.type === HISTORY_TYPES.COMPARE) {
        navigation.navigate(ROUTES.COMPARE);
        return;
      }
      const scheme = item.schemeId ? getSchemeById(item.schemeId) : null;
      if (item.type === HISTORY_TYPES.ELIGIBILITY_CHECK) {
        navigation.navigate(ROUTES.MAIN_TABS, {
          screen: ROUTES.ELIGIBILITY,
          params: scheme ? { schemeId: scheme.id, scheme } : undefined,
        });
        return;
      }
      if (item.type === HISTORY_TYPES.GUIDE_PROGRESS) {
        navigation.navigate(ROUTES.GUIDE, scheme ? { schemeId: scheme.id, scheme } : undefined);
        return;
      }
      if (scheme) {
        navigation.navigate(ROUTES.DETAILS, {
          schemeId: scheme.id,
          title: getSchemeText(scheme, 'title', language),
          scheme,
        });
      }
    },
    [language, navigation]
  );

  const countLabel =
    filteredHistory.length === 1
      ? t('history.countOne')
      : t('history.countMany').replace('{count}', String(filteredHistory.length));

  const renderItem = useCallback(
    ({ item }) => {
      const meta = TYPE_META[item.type] || TYPE_META[HISTORY_TYPES.VIEW_SCHEME];
      const text = getEntryText(item);
      const formattedDate = formatActivityDate(item.timestamp, language);

      return (
        <Pressable
          onPress={() => handleOpenItem(item)}
          style={({ pressed }) => [styles.itemCard, pressed && styles.itemPressed]}
        >
          <IconBadge name={meta.icon} variant={meta.iconVariant} size="sm" />
          <View style={styles.itemBody}>
            <View style={styles.badgeRow}>
              <Badge label={text.title} variant={meta.badgeVariant} />
            </View>
            {text.subtitle ? (
              <AppText variant="h3" numberOfLines={2} style={styles.itemSubtitle}>
                {text.subtitle}
              </AppText>
            ) : null}
            {formattedDate ? (
              <View style={styles.dateRow}>
                <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} />
                <AppText variant="caption" color={colors.textSecondary}>
                  {formattedDate}
                </AppText>
              </View>
            ) : null}
          </View>
          <Pressable
            onPress={() => removeHistoryItem(item.id)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('history.deleteItem')}
            style={({ pressed }) => [styles.deleteBtn, pressed && styles.deletePressed]}
          >
            <Ionicons name="trash-outline" size={18} color={colors.primary} />
          </Pressable>
        </Pressable>
      );
    },
    [getEntryText, handleOpenItem, language, removeHistoryItem, t]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <View style={styles.controls}>
        <AppText variant="h1" style={styles.title}>
          {t('history.title')}
        </AppText>
        <AppText variant="bodySmall" style={styles.subtitle}>
          {t('history.subtitle')}
        </AppText>

        {history.length > 0 ? (
          <>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {filterOptions.map((opt) => (
                <FilterChip
                  key={opt.id}
                  label={opt.label}
                  active={filterType === opt.id}
                  onPress={() => setFilterType(opt.id)}
                />
              ))}
            </ScrollView>

            <View style={styles.toolbar}>
              <AppText variant="caption" color={colors.textSecondary} style={styles.countText}>
                {countLabel}
              </AppText>
              <Pressable onPress={handleClearAll} hitSlop={8} style={styles.clearBtn}>
                <Ionicons name="trash-outline" size={15} color={colors.primary} />
                <AppText variant="caption" color={colors.primary} style={styles.clearText}>
                  {t('history.clearAll')}
                </AppText>
              </Pressable>
            </View>
          </>
        ) : null}
      </View>

      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          history.length > 0 && filterType !== 'all' ? (
            <EmptyState
              icon="filter-outline"
              title={t('history.noFilterTitle')}
              description={t('history.noFilterDescription')}
              actionLabel={t('history.showAll')}
              onActionPress={() => setFilterType('all')}
              style={styles.emptyState}
            />
          ) : (
            <EmptyState
              icon="time-outline"
              title={t('history.emptyTitle')}
              description={t('history.emptyDescription')}
              actionLabel={t('history.openSchemes')}
              onActionPress={() =>
                navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })
              }
              style={styles.emptyState}
            />
          )
        }
        ListFooterComponent={
          <Button
            title={t('history.openSchemes')}
            variant="outline"
            onPress={() =>
              navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })
            }
            style={styles.footerBtn}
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
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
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
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
    gap: spacing.sm + 2,
    ...shadows.sm,
  },
  itemPressed: {
    backgroundColor: colors.secondarySoft,
  },
  itemBody: {
    flex: 1,
    gap: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  itemSubtitle: {
    marginTop: 2,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  deleteBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deletePressed: {
    backgroundColor: colors.primarySoft,
  },
  emptyState: {
    marginVertical: spacing.md,
  },
  footerBtn: {
    marginTop: spacing.sm,
  },
});

export default HistoryScreen;
