import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DOC_STATUS } from '../services/GuideProgressContext';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';
import { AppText } from './AppText';
import { Badge } from './Badge';

const STATUS_STYLE = {
  [DOC_STATUS.PREPARED]: {
    icon: 'checkmark-circle',
    iconColor: colors.success,
    borderColor: colors.success,
    bgColor: colors.white,
    pillBg: colors.success,
    pillText: colors.white,
  },
  [DOC_STATUS.PENDING]: {
    icon: 'time-outline',
    iconColor: colors.primary,
    borderColor: colors.border,
    bgColor: colors.background,
    pillBg: colors.primary,
    pillText: colors.white,
  },
  [DOC_STATUS.NOT_APPLICABLE]: {
    icon: 'remove-circle-outline',
    iconColor: colors.textSecondary,
    borderColor: colors.divider,
    bgColor: colors.surface,
    pillBg: colors.soilBrown,
    pillText: colors.white,
  },
};

export function DocumentChecklist({
  documents = [],
  docStatuses = {},
  onChangeStatus,
  preparedCount = 0,
  pendingCount = 0,
  naCount = 0,
  docsPercentage = 0,
  labels = {},
}) {
  const { t } = useTranslation();
  const preparedText = labels.prepared || t('guide.docStatus.prepared');
  const pendingText = labels.pending || t('guide.docStatus.pending');
  const naText = labels.na || t('guide.docStatus.na');
  const statusOptions = [
    { id: DOC_STATUS.PREPARED, label: preparedText },
    { id: DOC_STATUS.PENDING, label: pendingText },
    { id: DOC_STATUS.NOT_APPLICABLE, label: naText },
  ];

  return (
    <View style={styles.container}>
      {/* Progress Summary */}
      <View style={styles.summaryBlock}>
        <View style={styles.summaryHeader}>
          <AppText variant="caption" color={colors.soilBrown} style={styles.summaryText}>
            {labels.completionLabel || `${docsPercentage}% complete`}
          </AppText>
          <Badge
            label={`${docsPercentage}%`}
            variant={docsPercentage === 100 && documents.length > 0 ? 'terracotta' : 'wheat'}
          />
        </View>
        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              {
                width: `${docsPercentage}%`,
                backgroundColor:
                  docsPercentage === 100 && documents.length > 0
                    ? colors.success
                    : colors.primary,
              },
            ]}
          />
        </View>
        <View style={styles.countsRow}>
          <Badge label={`${preparedText}: ${preparedCount}`} variant="cream" />
          <Badge label={`${pendingText}: ${pendingCount}`} variant="soft" />
          <Badge label={`${naText}: ${naCount}`} variant="outline" />
        </View>
      </View>

      {/* Checklist Rows */}
      <View style={styles.list}>
        {documents.map((doc, idx) => {
          const currentStatus = docStatuses[String(idx)] || DOC_STATUS.PENDING;
          const styleCfg = STATUS_STYLE[currentStatus] || STATUS_STYLE[DOC_STATUS.PENDING];

          return (
            <View
              key={`${idx}-${doc}`}
              style={[
                styles.rowCard,
                {
                  borderColor: styleCfg.borderColor,
                  backgroundColor: styleCfg.bgColor,
                },
              ]}
            >
              <View style={styles.docHeader}>
                <Ionicons name={styleCfg.icon} size={20} color={styleCfg.iconColor} />
                <AppText
                  variant="bodySmall"
                  color={colors.soilBrown}
                  style={[
                    styles.docTitle,
                    currentStatus === DOC_STATUS.NOT_APPLICABLE && styles.docTitleMuted,
                  ]}
                >
                  {doc}
                </AppText>
              </View>

              <View style={styles.statusRow}>
                {statusOptions.map((opt) => {
                  const active = currentStatus === opt.id;
                  const optCfg = STATUS_STYLE[opt.id];
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => onChangeStatus && onChangeStatus(idx, opt.id)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: active }}
                      style={({ pressed }) => [
                        styles.statusPill,
                        active && {
                          backgroundColor: optCfg.pillBg,
                          borderColor: optCfg.pillBg,
                        },
                        pressed && styles.pressed,
                      ]}
                    >
                      <AppText
                        variant="caption"
                        color={active ? optCfg.pillText : colors.soilBrown}
                        style={styles.pillLabel}
                        numberOfLines={1}
                      >
                        {opt.label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  summaryBlock: {
    gap: spacing.xs + 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  summaryText: {
    fontWeight: '600',
    flex: 1,
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.divider,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
  countsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    marginTop: 2,
  },
  list: {
    gap: spacing.sm,
  },
  rowCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.sm + 4,
    gap: spacing.sm,
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  docTitle: {
    flex: 1,
    fontWeight: '600',
  },
  docTitleMuted: {
    opacity: 0.6,
    textDecorationLine: 'line-through',
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.xs + 2,
  },
  statusPill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  pillLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});

export default DocumentChecklist;
