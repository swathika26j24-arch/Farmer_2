import React from 'react';
import { Text } from 'react-native';
import { usePreferences } from '../services/PreferencesContext';
import { colors, textVariants } from '../theme';

export function AppText({ variant = 'body', color, align, style, children, ...props }) {
  const { settings } = usePreferences();
  const variantStyle = textVariants[variant] || textVariants.body;

  const accessibilityStyle = {};
  if (settings?.largeText && typeof variantStyle.fontSize === 'number') {
    accessibilityStyle.fontSize = Math.round(variantStyle.fontSize * 1.15);
    if (typeof variantStyle.lineHeight === 'number') {
      accessibilityStyle.lineHeight = Math.round(variantStyle.lineHeight * 1.15);
    }
  }
  const resolvedColor = color || variantStyle.color;
  if (settings?.highContrast && resolvedColor === colors.textSecondary) {
    accessibilityStyle.color = colors.soilBrown;
  }
  const resolvedTextColor = accessibilityStyle.color || color;

  return (
    <Text
      style={[
        variantStyle,
        accessibilityStyle,
        color ? { color: resolvedTextColor } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

export default AppText;
