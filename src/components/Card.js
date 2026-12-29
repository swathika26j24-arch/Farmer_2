import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme';

const CARD_PADDING = {
  none: spacing.none,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
};

export function Card({
  children,
  variant = 'elevated',
  padding = 'md',
  style,
  ...props
}) {
  return (
    <View
      style={[
        styles.base,
        styles[variant] || styles.elevated,
        { padding: CARD_PADDING[padding] ?? spacing.md },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  elevated: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  outlined: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cream: {
    backgroundColor: colors.secondarySoft,
    borderWidth: 1,
    borderColor: colors.goldenWheat,
  },
  accent: {
    backgroundColor: colors.primary,
    borderWidth: 0,
    ...shadows.md,
  },
});

export default Card;
