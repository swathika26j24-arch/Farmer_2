import React from 'react';
import { Text } from 'react-native';
import { textVariants } from '../theme';

export function AppText({ variant = 'body', color, align, style, children, ...props }) {
  const variantStyle = textVariants[variant] || textVariants.body;

  return (
    <Text
      style={[
        variantStyle,
        color ? { color } : null,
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
