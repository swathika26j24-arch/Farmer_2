import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme';

export function Divider({ verticalSpacing = 0, style }) {
  return (
    <View
      style={[
        styles.divider,
        verticalSpacing ? { marginVertical: spacing[verticalSpacing] ?? verticalSpacing } : null,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    width: '100%',
  },
});

export default Divider;
