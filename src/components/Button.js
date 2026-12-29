import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { AppText } from './AppText';

const SIZE_STYLES = {
  sm: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    fontSize: typography.sizes.sm,
    iconSize: 16,
  },
  md: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.lg,
    fontSize: typography.sizes.md,
    iconSize: 18,
  },
  lg: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    fontSize: typography.sizes.md,
    iconSize: 20,
  },
};

const VARIANT_CONFIG = {
  primary: {
    container: {
      backgroundColor: colors.primary,
      borderWidth: 1,
      borderColor: colors.primary,
      ...shadows.sm,
    },
    pressed: {
      backgroundColor: colors.primaryDark,
      borderColor: colors.primaryDark,
    },
    textColor: colors.textOnPrimary,
  },
  secondary: {
    container: {
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: colors.secondary,
      ...shadows.sm,
    },
    pressed: {
      opacity: 0.88,
    },
    textColor: colors.textOnSecondary,
  },
  outline: {
    container: {
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    pressed: {
      backgroundColor: colors.primarySoft,
    },
    textColor: colors.primary,
  },
  ghost: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 0,
    },
    pressed: {
      backgroundColor: colors.primarySoft,
    },
    textColor: colors.primary,
  },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
}) {
  const variantCfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.primary;
  const sizeCfg = SIZE_STYLES[size] || SIZE_STYLES.md;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        variantCfg.container,
        {
          paddingVertical: sizeCfg.paddingVertical,
          paddingHorizontal: sizeCfg.paddingHorizontal,
        },
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && variantCfg.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantCfg.textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? (
            <Ionicons name={leftIcon} size={sizeCfg.iconSize} color={variantCfg.textColor} />
          ) : null}
          <AppText
            variant="button"
            color={variantCfg.textColor}
            style={{ fontSize: sizeCfg.fontSize }}
          >
            {title}
          </AppText>
          {rightIcon ? (
            <Ionicons name={rightIcon} size={sizeCfg.iconSize} color={variantCfg.textColor} />
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default Button;
