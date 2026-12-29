import React, { useMemo, useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Card,
  Divider,
  EmptyState,
  IconBadge,
  NavRow,
  ScreenContainer,
  SearchBar,
  SectionHeader,
} from '../components';
import { FAQS, OFFICIAL_RESOURCES } from '../data';
import { ROUTES } from '../navigation/routes';
import { isApprovedOfficialUrl } from '../services/officialLinkService';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

export function HelpScreen({ navigation }) {
  const { t } = useTranslation();
  const [faqQuery, setFaqQuery] = useState('');
  const [expandedId, setExpandedId] = useState(FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const normalized = faqQuery.trim().toLowerCase();
    if (!normalized) {
      return FAQS;
    }
    return FAQS.filter((item) => {
      const q = t(item.qKey).toLowerCase();
      const a = t(item.aKey).toLowerCase();
      return q.includes(normalized) || a.includes(normalized);
    });
  }, [faqQuery, t]);

  const handleOpenResource = async (url) => {
    if (!isApprovedOfficialUrl(url)) {
      Alert.alert(t('errors.linkOpenTitle'), t('errors.linkOpenMessage'));
      return;
    }
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(t('errors.linkOpenTitle'), `${t('errors.linkOpenMessage')}\n${url}`);
      }
    } catch {
      Alert.alert(t('errors.linkOpenTitle'), `${t('errors.linkOpenMessage')}\n${url}`);
    }
  };

  const faqCountLabel =
    filteredFaqs.length === 1
      ? t('help.faqCountOne')
      : t('help.faqCountMany', { count: filteredFaqs.length });

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('help.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('help.subtitle')}
      </AppText>

      {/* Non-Government Disclaimer */}
      <Card variant="cream" padding="md" style={styles.disclaimerCard}>
        <View style={styles.disclaimerHeader}>
          <Ionicons name="shield-outline" size={20} color={colors.primary} />
          <AppText variant="h3" color={colors.primary} style={styles.flexText}>
            {t('help.nonGovTitle')}
          </AppText>
        </View>
        <AppText variant="caption" color={colors.soilBrown}>
          {t('help.nonGovBody')}
        </AppText>
      </Card>

      {/* App Information Links: About, Privacy, Guide, Settings */}
      <SectionHeader title={t('help.quickLinksTitle')} />
      <Card padding="none" style={styles.card}>
        <NavRow
          icon="information-circle-outline"
          label={t('help.aboutLink')}
          description={t('help.aboutLinkDesc')}
          onPress={() => navigation.navigate(ROUTES.ABOUT)}
        />
        <NavRow
          icon="lock-closed-outline"
          label={t('help.privacyLink')}
          description={t('help.privacyLinkDesc')}
          onPress={() => navigation.navigate(ROUTES.PRIVACY)}
        />
        <NavRow
          icon="book-outline"
          label={t('help.openGuide')}
          onPress={() => navigation.navigate(ROUTES.GUIDE)}
        />
        <NavRow
          icon="settings-outline"
          label={t('help.openSettings')}
          showDivider={false}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
        />
      </Card>

      {/* Searchable FAQs */}
      <SectionHeader title={t('help.faqsTitle')} />
      <SearchBar
        value={faqQuery}
        onChangeText={setFaqQuery}
        placeholder={t('help.faqSearchPlaceholder')}
        style={styles.searchBar}
      />
      <AppText variant="caption" color={colors.textSecondary} style={styles.countText}>
        {faqCountLabel}
      </AppText>

      {filteredFaqs.length > 0 ? (
        <Card padding="none" style={styles.card}>
          {filteredFaqs.map((faq, idx) => {
            const expanded = expandedId === faq.id;
            return (
              <View key={faq.id}>
                {idx > 0 ? <Divider /> : null}
                <Pressable
                  onPress={() => setExpandedId(expanded ? null : faq.id)}
                  style={({ pressed }) => [styles.faqHeader, pressed && styles.pressed]}
                  accessibilityRole="button"
                  accessibilityLabel={t(faq.qKey)}
                  accessibilityState={{ expanded }}
                >
                  <AppText variant="h3" style={styles.flexText}>
                    {t(faq.qKey)}
                  </AppText>
                  <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={colors.primary}
                  />
                </Pressable>
                {expanded ? (
                  <View style={styles.faqBody}>
                    <AppText variant="bodySmall" color={colors.soilBrown}>
                      {t(faq.aKey)}
                    </AppText>
                  </View>
                ) : null}
              </View>
            );
          })}
        </Card>
      ) : (
        <EmptyState
          icon="search-outline"
          title={t('help.faqEmptyTitle')}
          description={t('help.faqEmptyDesc')}
          actionLabel={t('common.clearSearch')}
          onActionPress={() => setFaqQuery('')}
          style={styles.card}
        />
      )}

      {/* Verified Official Resources */}
      <SectionHeader
        title={t('help.resourcesTitle')}
        subtitle={t('help.resourcesSubtitle')}
      />
      <Card padding="none" style={styles.card}>
        {OFFICIAL_RESOURCES.map((res, idx) => (
          <View key={res.id}>
            {idx > 0 ? <Divider /> : null}
            <Pressable
              onPress={() => handleOpenResource(res.url)}
              style={({ pressed }) => [styles.resourceRow, pressed && styles.pressed]}
              accessibilityRole="link"
              accessibilityLabel={`${t(res.titleKey)}. ${t(res.descKey)}`}
            >
              <IconBadge name={res.icon} variant="wheat" size="sm" />
              <View style={styles.resourceText}>
                <AppText variant="h3">{t(res.titleKey)}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>
                  {t(res.descKey)}
                </AppText>
                <AppText variant="caption" color={colors.primary} numberOfLines={1} style={styles.urlText}>
                  {res.url}
                </AppText>
              </View>
              <Ionicons name="open-outline" size={18} color={colors.primary} />
            </Pressable>
          </View>
        ))}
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
  disclaimerCard: {
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  flexText: {
    flex: 1,
  },
  card: {
    marginBottom: spacing.lg,
  },
  searchBar: {
    marginBottom: spacing.xs + 2,
  },
  countText: {
    fontWeight: '600',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.surface,
  },
  faqBody: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    paddingTop: 2,
    backgroundColor: colors.secondarySoft,
  },
  resourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm + 2,
    backgroundColor: colors.surface,
  },
  resourceText: {
    flex: 1,
    gap: 2,
  },
  urlText: {
    fontWeight: '600',
    marginTop: 2,
  },
  pressed: {
    backgroundColor: colors.secondarySoft,
  },
});

export default HelpScreen;
