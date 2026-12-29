import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { AppText } from './AppText';

export function FilterChip({
  label,
  active = false,
  icon,
  removable = false,
  onPress,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        removable && styles.chipRemovable,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={13}
          color={active ? colors.white : colors.primary}
        />
      ) : null}
      <AppText
        variant="caption"
        color={active ? colors.white : colors.soilBrown}
        style={styles.label}
        numberOfLines={1}
      >
        {label}
      </AppText>
      {removable ? (
        <Ionicons
          name="close"
          size={13}
          color={active ? colors.white : colors.soilBrown}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipRemovable: {
    backgroundColor: colors.secondarySoft,
    borderColor: colors.goldenWheat,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
  },
  label: {
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.82,
  },
});

export default FilterChip;
