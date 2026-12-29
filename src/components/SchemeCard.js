import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

export function SchemeCard({
  categoryLabel,
  categoryIcon,
  sampleLabel,
  title,
  summary,
  benefitText,
  benefitHighlight,
  stateLabel,
  documentsCount,
  documentsLabel,
  isBookmarked = false,
  onToggleBookmark,
  onPressDetails,
  onPressCompare,
  detailsLabel,
  compareLabel,
  style,
}) {
  const { t } = useTranslation();
  const resolvedDetailsLabel = detailsLabel || t('common.viewDetails');
  const resolvedCompareLabel = compareLabel || t('common.compare');
  const resolvedDocsLabel = documentsLabel || t('common.docsShort');
  return (
    <Pressable
      onPress={onPressDetails}
      style={({ pressed }) => [pressed && styles.cardPressed, style]}
    >
      <Card variant="elevated" padding="md">
        <View style={styles.topRow}>
          <View style={styles.badgesRow}>
            {categoryLabel ? (
              <Badge label={categoryLabel} variant="wheat" icon={categoryIcon} />
            ) : null}
            {sampleLabel ? <Badge label={sampleLabel} variant="cream" /> : null}
          </View>
          {onToggleBookmark ? (
            <Pressable
              onPress={onToggleBookmark}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                isBookmarked ? t('common.removeBookmark') : t('common.saveBookmark')
              }
              accessibilityState={{ selected: isBookmarked }}
              style={({ pressed }) => [
                styles.bookmarkBtn,
                isBookmarked && styles.bookmarkBtnActive,
                pressed && styles.bookmarkPressed,
              ]}
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isBookmarked ? colors.white : colors.primary}
              />
            </Pressable>
          ) : null}
        </View>

        <AppText variant="h2" style={styles.title} numberOfLines={2}>
          {title}
        </AppText>
        <AppText variant="bodySmall" style={styles.summary} numberOfLines={2}>
          {summary}
        </AppText>

        {benefitText || benefitHighlight ? (
          <View style={styles.benefitBox}>
            <Ionicons name="gift-outline" size={16} color={colors.primary} style={styles.benefitIcon} />
            <View style={styles.benefitTextWrap}>
              {benefitText ? (
                <AppText variant="caption" color={colors.primary} style={styles.benefitLabel}>
                  {benefitText}
                </AppText>
              ) : null}
              {benefitHighlight ? (
                <AppText variant="caption" color={colors.soilBrown} numberOfLines={2}>
                  {benefitHighlight}
                </AppText>
              ) : null}
            </View>
          </View>
        ) : null}

        <View style={styles.metaRow}>
          {stateLabel ? (
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
              <AppText variant="caption" color={colors.textSecondary} numberOfLines={1} style={styles.metaText}>
                {stateLabel}
              </AppText>
            </View>
          ) : null}
          {typeof documentsCount === 'number' ? (
            <View style={styles.docsItem}>
              <Ionicons name="document-text-outline" size={14} color={colors.textSecondary} />
              <AppText variant="caption" color={colors.textSecondary}>
                {documentsCount} {resolvedDocsLabel}
              </AppText>
            </View>
          ) : null}
        </View>

        <View style={styles.actionsRow}>
          <Button
            title={resolvedDetailsLabel}
            size="sm"
            rightIcon="arrow-forward"
            onPress={onPressDetails}
            fullWidth={false}
            style={styles.detailsBtn}
          />
          {onPressCompare ? (
            <Button
              title={resolvedCompareLabel}
              variant="outline"
              size="sm"
              leftIcon="git-compare-outline"
              onPress={onPressCompare}
              fullWidth={false}
            />
          ) : null}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardPressed: {
    opacity: 0.94,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    flex: 1,
  },
  bookmarkBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  bookmarkPressed: {
    opacity: 0.8,
  },
  title: {
    marginBottom: spacing.xs,
  },
  summary: {
    marginBottom: spacing.sm + 2,
  },
  benefitBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.secondarySoft,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm + 2,
    gap: spacing.sm,
    marginBottom: spacing.sm + 2,
  },
  benefitIcon: {
    marginTop: 2,
  },
  benefitTextWrap: {
    flex: 1,
    gap: 2,
  },
  benefitLabel: {
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  metaText: {
    flex: 1,
  },
  docsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  detailsBtn: {
    flexGrow: 1,
  },
});

export default SchemeCard;
