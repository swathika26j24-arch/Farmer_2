import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../translations';
import { colors, radius, spacing } from '../theme';
import { AppText } from './AppText';

const ORIGIN_STYLES = {
  sample: {
    icon: 'flask-outline',
    bg: colors.goldenWheat,
    border: colors.goldenWheat,
    text: colors.soilBrown,
    labelKey: 'offline.badgeSample',
  },
  cached: {
    icon: 'cloud-offline-outline',
    bg: colors.primarySoft,
    border: colors.border,
    text: colors.primaryDark,
    labelKey: 'offline.badgeCached',
  },
  verified: {
    icon: 'shield-checkmark-outline',
    bg: colors.success,
    border: colors.success,
    text: colors.white,
    labelKey: 'offline.badgeVerified',
  },
};

export function DataStatusBadge({ origin = 'sample', style }) {
  const { t } = useTranslation();
  const cfg = ORIGIN_STYLES[origin] || ORIGIN_STYLES.sample;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: cfg.bg, borderColor: cfg.border },
        style,
      ]}
    >
      <Ionicons name={cfg.icon} size={13} color={cfg.text} />
      <AppText variant="caption" color={cfg.text} style={styles.label}>
        {t(cfg.labelKey)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    gap: spacing.xs,
  },
  label: {
    fontWeight: '700',
  },
});

export default DataStatusBadge;
