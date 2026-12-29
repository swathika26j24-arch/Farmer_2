import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  FilterChip,
  ScreenContainer,
} from '../components';
import { GOVERNMENT_LEVEL_OPTIONS, SCHEMES, getSchemeById, getSchemeText } from '../data';
import { ROUTES } from '../navigation/routes';
import { useTranslation } from '../translations';
import { colors, spacing } from '../theme';

function CompareRow({ label, leftValue, rightValue }) {
  return (
    <View style={styles.rowWrap}>
      <AppText variant="label" color={colors.textSecondary} style={styles.rowLabel}>
        {label}
      </AppText>
      <View style={styles.rowCols}>
        <AppText variant="caption" color={colors.soilBrown} style={styles.colText}>
          {leftValue}
        </AppText>
        <View style={styles.colDivider} />
        <AppText variant="caption" color={colors.soilBrown} style={styles.colText}>
          {rightValue}
        </AppText>
      </View>
    </View>
  );
}

export function CompareScreen({ navigation, route }) {
  const { t, language } = useTranslation();
  const initialLeft = route?.params?.schemeId || SCHEMES[0].id;
  const fallbackRight = SCHEMES.find((s) => s.id !== initialLeft)?.id || SCHEMES[1].id;

  const [leftId, setLeftId] = useState(initialLeft);
  const [rightId, setRightId] = useState(fallbackRight);

  useEffect(() => {
    if (route?.params?.schemeId) {
      setLeftId(route.params.schemeId);
      setRightId((prev) =>
        prev === route.params.schemeId
          ? SCHEMES.find((s) => s.id !== route.params.schemeId)?.id || prev
          : prev
      );
    }
  }, [route?.params?.schemeId]);

  const leftScheme = getSchemeById(leftId) || SCHEMES[0];
  const rightScheme = getSchemeById(rightId) || SCHEMES[1];

  const getGovLevelLabel = (code) => {
    const match = GOVERNMENT_LEVEL_OPTIONS.find((opt) => opt.id === code);
    return match ? t(match.labelKey) : code || '—';
  };

  const openScheme = (scheme) => {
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

      <AppText variant="label" color={colors.primary} style={styles.selectorLabel}>
        {t('compare.selectLeft')}
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
        {SCHEMES.map((item) => (
          <FilterChip
            key={`l-${item.id}`}
            label={getSchemeText(item, 'badge', language)}
            active={leftId === item.id}
            onPress={() => setLeftId(item.id)}
          />
        ))}
      </ScrollView>

      <AppText variant="label" color={colors.soilBrown} style={styles.selectorLabel}>
        {t('compare.selectRight')}
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
        {SCHEMES.map((item) => (
          <FilterChip
            key={`r-${item.id}`}
            label={getSchemeText(item, 'badge', language)}
            active={rightId === item.id}
            onPress={() => setRightId(item.id)}
          />
        ))}
      </ScrollView>

      <Card variant="elevated" padding="md" style={styles.card}>
        <View style={styles.colHeaderRow}>
          <View style={styles.colHeader}>
            <Badge label={t('compare.selectLeft')} variant="terracotta" />
            <AppText variant="h3" style={styles.headerName}>
              {getSchemeText(leftScheme, 'title', language)}
            </AppText>
          </View>
          <View style={styles.colDivider} />
          <View style={styles.colHeader}>
            <Badge label={t('compare.selectRight')} variant="wheat" />
            <AppText variant="h3" style={styles.headerName}>
              {getSchemeText(rightScheme, 'title', language)}
            </AppText>
          </View>
        </View>

        <Divider verticalSpacing="md" />
        <CompareRow
          label={t('compare.rowBenefit')}
          leftValue={getSchemeText(leftScheme, 'benefit', language)}
          rightValue={getSchemeText(rightScheme, 'benefit', language)}
        />
        <Divider verticalSpacing="sm" />
        <CompareRow
          label={t('compare.rowState')}
          leftValue={getSchemeText(leftScheme, 'state', language)}
          rightValue={getSchemeText(rightScheme, 'state', language)}
        />
        <Divider verticalSpacing="sm" />
        <CompareRow
          label={t('compare.rowDocs')}
          leftValue={`${leftScheme.documentsCount}`}
          rightValue={`${rightScheme.documentsCount}`}
        />
        <Divider verticalSpacing="sm" />
        <CompareRow
          label={t('compare.rowGovLevel')}
          leftValue={getGovLevelLabel(leftScheme.governmentLevel)}
          rightValue={getGovLevelLabel(rightScheme.governmentLevel)}
        />
        <Divider verticalSpacing="sm" />
        <CompareRow
          label={t('compare.rowStatus')}
          leftValue={getSchemeText(leftScheme, 'verificationStatus', language)}
          rightValue={getSchemeText(rightScheme, 'verificationStatus', language)}
        />

        <Divider verticalSpacing="md" />
        <View style={styles.detailButtons}>
          <Button
            title={t('compare.openDetails')}
            variant="primary"
            size="sm"
            onPress={() => openScheme(leftScheme)}
            fullWidth={false}
            style={styles.halfBtn}
          />
          <Button
            title={t('compare.openDetails')}
            variant="outline"
            size="sm"
            onPress={() => openScheme(rightScheme)}
            fullWidth={false}
            style={styles.halfBtn}
          />
        </View>
      </Card>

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
  selectorLabel: {
    marginBottom: spacing.xs,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.sm + 4,
  },
  card: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  colHeaderRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  colHeader: {
    flex: 1,
    gap: spacing.xs,
  },
  headerName: {
    marginTop: 2,
  },
  colDivider: {
    width: 1,
    backgroundColor: colors.divider,
  },
  rowWrap: {
    gap: spacing.xs,
  },
  rowLabel: {
    fontSize: 11,
  },
  rowCols: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  colText: {
    flex: 1,
    fontWeight: '600',
  },
  detailButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  halfBtn: {
    flex: 1,
  },
});

export default CompareScreen;
