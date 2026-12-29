import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';
import { AppText } from './AppText';
import { IconBadge } from './IconBadge';

export function NavRow({
  icon,
  label,
  description,
  onPress,
  iconVariant = 'cream',
  showDivider = true,
  rightElement,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={description}
      style={({ pressed }) => [
        styles.row,
        showDivider && styles.divider,
        pressed && styles.pressed,
      ]}
    >
      {icon ? <IconBadge name={icon} variant={iconVariant} size="sm" /> : null}
      <View style={styles.textWrap}>
        <AppText variant="h3">{label}</AppText>
        {description ? (
          <AppText variant="caption" style={styles.description}>
            {description}
          </AppText>
        ) : null}
      </View>
      {rightElement || <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    gap: spacing.sm + 4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  pressed: {
    backgroundColor: colors.secondarySoft,
  },
  textWrap: {
    flex: 1,
  },
  description: {
    marginTop: 2,
  },
});

export default NavRow;
