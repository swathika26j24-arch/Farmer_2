import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';
import { AppText } from './AppText';

const BADGE_VARIANTS = {
  wheat: {
    bg: colors.goldenWheat,
    border: colors.goldenWheat,
    text: colors.soilBrown,
  },
  terracotta: {
    bg: colors.primary,
    border: colors.primary,
    text: colors.white,
  },
  soft: {
    bg: colors.primarySoft,
    border: colors.primarySoft,
    text: colors.primaryDark,
  },
  cream: {
    bg: colors.secondarySoft,
    border: colors.border,
    text: colors.soilBrown,
  },
  outline: {
    bg: colors.surface,
    border: colors.border,
    text: colors.soilBrown,
  },
};

export function Badge({ label, variant = 'wheat', icon, style }) {
  const cfg = BADGE_VARIANTS[variant] || BADGE_VARIANTS.wheat;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: cfg.bg, borderColor: cfg.border },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={13} color={cfg.text} /> : null}
      <AppText variant="caption" color={cfg.text} style={styles.text}>
        {label}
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
  text: {
    fontWeight: typography.weights.semibold,
  },
});

export default Badge;
