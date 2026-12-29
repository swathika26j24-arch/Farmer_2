import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

const ICON_VARIANTS = {
  primary: { bg: colors.primary, color: colors.white },
  wheat: { bg: colors.goldenWheat, color: colors.soilBrown },
  cream: { bg: colors.harvestCream, color: colors.primary },
  brown: { bg: colors.soilBrown, color: colors.white },
  soft: { bg: colors.primarySoft, color: colors.primary },
};

const ICON_SIZES = {
  sm: { box: 36, icon: 18, borderRadius: radius.sm },
  md: { box: 44, icon: 22, borderRadius: radius.md },
  lg: { box: 52, icon: 26, borderRadius: radius.md },
};

export function IconBadge({ name, variant = 'primary', size = 'md', round = false, style }) {
  const colorCfg = ICON_VARIANTS[variant] || ICON_VARIANTS.primary;
  const sizeCfg = ICON_SIZES[size] || ICON_SIZES.md;

  return (
    <View
      style={[
        styles.box,
        {
          width: sizeCfg.box,
          height: sizeCfg.box,
          borderRadius: round ? radius.pill : sizeCfg.borderRadius,
          backgroundColor: colorCfg.bg,
        },
        style,
      ]}
    >
      <Ionicons name={name} size={sizeCfg.icon} color={colorCfg.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default IconBadge;
