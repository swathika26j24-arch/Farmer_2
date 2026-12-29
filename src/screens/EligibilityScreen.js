import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  FilterChip,
  ScreenContainer,
} from '../components';
import { SCHEMES, getSchemeById, getSchemeList, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';

export function EligibilityScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const initialSchemeId = route?.params?.schemeId || route?.params?.scheme?.id || SCHEMES[0].id;
  const [selectedId, setSelectedId] = useState(initialSchemeId);
  const [checkedMap, setCheckedMap] = useState({});

  useEffect(() => {
    if (route?.params?.schemeId) {
      setSelectedId(route.params.schemeId);
      setCheckedMap({});
    }
  }, [route?.params?.schemeId]);

  const scheme = getSchemeById(selectedId) || SCHEMES[0];
  const criteria = getSchemeList(scheme, 'eligibility', language);
  const checkedCount = criteria.filter((_, i) => checkedMap[i]).length;
  const allChecked = criteria.length > 0 && checkedCount === criteria.length;

  const toggleItem = (index) => {
    setCheckedMap((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <ScreenContainer scrollable>
      <AppText variant="h1" style={styles.title}>
        {t('eligibility.title')}
      </AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>
        {t('eligibility.subtitle')}
      </AppText>

      <AppText variant="label" color={colors.soilBrown} style={styles.selectorLabel}>
        {t('eligibility.selectSchemeLabel')}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {SCHEMES.map((item) => (
          <FilterChip
            key={item.id}
            label={getSchemeText(item, 'badge', language)}
            active={selectedId === item.id}
            onPress={() => {
              setSelectedId(item.id);
              setCheckedMap({});
            }}
          />
        ))}
      </ScrollView>

      <Card variant={allChecked ? 'cream' : 'elevated'} padding="md" style={styles.card}>
        <View style={styles.headerRow}>
          <AppText variant="h2" style={styles.schemeTitle}>
            {getSchemeText(scheme, 'title', language)}
          </AppText>
          <Badge
            label={t('eligibility.progressLabel')
              .replace('{checked}', String(checkedCount))
              .replace('{total}', String(criteria.length))}
            variant={allChecked ? 'terracotta' : 'wheat'}
          />
        </View>

        <View style={styles.list}>
          {criteria.map((criterion, index) => {
            const checked = Boolean(checkedMap[index]);
            return (
              <Pressable
                key={`${scheme.id}-${index}`}
                onPress={() => toggleItem(index)}
                style={[styles.checkRow, checked && styles.checkRowActive]}
              >
                <Ionicons
                  name={checked ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={checked ? colors.success : colors.textSecondary}
                />
                <AppText variant="bodySmall" color={colors.soilBrown} style={styles.checkText}>
                  {criterion}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {allChecked ? (
          <View style={styles.readyBox}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <AppText variant="caption" color={colors.soilBrown} style={styles.readyText}>
              {t('eligibility.readyDescription')}
            </AppText>
          </View>
        ) : null}
      </Card>

      <View style={styles.actions}>
        <Button
          title={t('eligibility.openDetails')}
          variant="primary"
          onPress={() =>
            navigation.navigate(ROUTES.DETAILS, {
              schemeId: scheme.id,
              title: getSchemeText(scheme, 'title', language),
              scheme,
            })
          }
        />
        <Button
          title={t('eligibility.browseSchemes')}
          variant="outline"
          onPress={() => navigation.navigate(ROUTES.SCHEMES)}
        />
      </View>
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
  selectorLabel: {
    marginBottom: spacing.xs,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  card: {
    marginBottom: spacing.lg,
  },
  headerRow: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  schemeTitle: {
    marginBottom: 2,
  },
  list: {
    gap: spacing.sm,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 4,
    gap: spacing.sm,
  },
  checkRowActive: {
    backgroundColor: colors.white,
    borderColor: colors.success,
  },
  checkText: {
    flex: 1,
  },
  readyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.sm + 2,
    borderRadius: radius.md,
    backgroundColor: colors.white,
  },
  readyText: {
    flex: 1,
    fontWeight: '600',
  },
  actions: {
    gap: spacing.sm,
  },
});

export default EligibilityScreen;
