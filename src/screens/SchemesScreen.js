import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  NavRow,
  ScreenContainer,
  SearchBar,
  SectionHeader,
} from '../components';
import {
  SCHEMES_DATASET_META,
  SCHEME_CATEGORIES,
  filterSchemes,
  getSchemeText,
} from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

export function SchemesScreen({ navigation, route }) {
  const { t, language } = useTranslation();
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

  const schemes = useMemo(
    () => filterSchemes(query, selectedCategory),
    [query, selectedCategory]
  );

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
        {t('schemes.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('schemes.subtitle')}
      </AppText>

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

      {schemes.length > 0 ? (
        <View style={styles.list}>
          {schemes.map((scheme) => (
            <Card key={scheme.id} variant="elevated" padding="md">
              <View style={styles.cardHeader}>
                <Badge label={getSchemeText(scheme, 'badge', language)} variant="wheat" />
                <AppText variant="caption" color={colors.primary} style={styles.stateText} numberOfLines={1}>
                  {getSchemeText(scheme, 'benefit', language)}
                </AppText>
              </View>
              <AppText variant="h2" style={styles.cardTitle}>
                {getSchemeText(scheme, 'title', language)}
              </AppText>
              <AppText variant="bodySmall" style={styles.cardDescription}>
                {getSchemeText(scheme, 'summary', language)}
              </AppText>
              <View style={styles.metaRow}>
                <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
                <AppText variant="caption" color={colors.textSecondary} numberOfLines={1} style={styles.metaText}>
                  {getSchemeText(scheme, 'state', language)}
                </AppText>
              </View>
              <View style={styles.buttonRow}>
                <Button
                  title={t('schemes.openDetails')}
                  size="sm"
                  rightIcon="arrow-forward"
                  onPress={() => openDetails(scheme)}
                  style={styles.flexBtn}
                  fullWidth={false}
                />
                <Button
                  title={t('schemes.openCompare')}
                  variant="outline"
                  size="sm"
                  onPress={() => navigation.navigate(ROUTES.COMPARE)}
                  fullWidth={false}
                />
              </View>
            </Card>
          ))}
        </View>
      ) : (
        <Card variant="cream" padding="lg" style={styles.emptyCard}>
          <AppText variant="bodySmall" align="center" style={styles.emptyText}>
            {t('schemes.noMatches')}
          </AppText>
          <Button
            title={t('schemes.clearFilters')}
            variant="outline"
            size="sm"
            fullWidth={false}
            onPress={() => {
              setQuery('');
              setSelectedCategory(null);
            }}
          />
        </Card>
      )}

      <SectionHeader title={t('screens.guide')} style={styles.guideHeader} />
      <Card padding="none">
        <NavRow
          icon="book-outline"
          label={t('schemes.openGuide')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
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
    marginBottom: spacing.sm + 4,
  },
  noticeCard: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  searchBar: {
    marginBottom: spacing.sm + 4,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontWeight: '600',
  },
  list: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  stateText: {
    fontWeight: '600',
    flexShrink: 1,
  },
  cardTitle: {
    marginBottom: spacing.xs,
  },
  cardDescription: {
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  metaText: {
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  flexBtn: {
    flexGrow: 1,
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  emptyText: {
    marginBottom: spacing.xs,
  },
  guideHeader: {
    marginTop: spacing.xs,
  },
});

export default SchemesScreen;
