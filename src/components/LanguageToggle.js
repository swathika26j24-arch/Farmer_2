import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LANGUAGE_OPTIONS, useTranslation } from '../translations';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { AppText } from './AppText';

export function LanguageToggle({ style, compact = false }) {
  const { language, setLanguage } = useTranslation();

  return (
    <View style={[styles.container, compact && styles.compactContainer, style]}>
      {LANGUAGE_OPTIONS.map((option) => {
        const active = language === option.code;
        return (
          <Pressable
            key={option.code}
            onPress={() => setLanguage(option.code)}
            accessibilityRole="button"
            accessibilityLabel={option.nativeLabel}
            accessibilityState={{ selected: active }}
            style={[
              styles.option,
              compact && styles.compactOption,
              active && styles.activeOption,
            ]}
          >
            <AppText
              variant="caption"
              color={active ? colors.white : colors.soilBrown}
              style={[styles.label, active && styles.activeLabel]}
            >
              {option.nativeLabel}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    ...shadows.sm,
  },
  compactContainer: {
    padding: 2,
  },
  option: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactOption: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + 4,
  },
  activeOption: {
    backgroundColor: colors.primary,
  },
  label: {
    fontWeight: typography.weights.semibold,
  },
  activeLabel: {
    fontWeight: typography.weights.bold,
  },
});

export default LanguageToggle;
