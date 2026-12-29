import { colors } from './colors';

export const sizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 30,
};

export const lineHeights = {
  xs: 16,
  sm: 20,
  md: 23,
  lg: 26,
  xl: 30,
  xxl: 36,
};

export const weights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const textVariants = {
  display: {
    fontSize: sizes.xxl,
    lineHeight: lineHeights.xxl,
    fontWeight: weights.bold,
    color: colors.text,
  },
  h1: {
    fontSize: sizes.xl,
    lineHeight: lineHeights.xl,
    fontWeight: weights.bold,
    color: colors.text,
  },
  h2: {
    fontSize: sizes.lg,
    lineHeight: lineHeights.lg,
    fontWeight: weights.semibold,
    color: colors.text,
  },
  h3: {
    fontSize: sizes.md,
    lineHeight: lineHeights.md,
    fontWeight: weights.semibold,
    color: colors.text,
  },
  body: {
    fontSize: sizes.md,
    lineHeight: lineHeights.md,
    fontWeight: weights.regular,
    color: colors.text,
  },
  bodySmall: {
    fontSize: sizes.sm,
    lineHeight: lineHeights.sm,
    fontWeight: weights.regular,
    color: colors.textSecondary,
  },
  label: {
    fontSize: sizes.xs,
    lineHeight: lineHeights.xs,
    fontWeight: weights.semibold,
    color: colors.textSecondary,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  caption: {
    fontSize: sizes.xs,
    lineHeight: lineHeights.xs,
    fontWeight: weights.medium,
    color: colors.textSecondary,
  },
  button: {
    fontSize: sizes.md,
    lineHeight: lineHeights.md,
    fontWeight: weights.semibold,
    color: colors.textOnPrimary,
  },
};

export const typography = {
  sizes,
  lineHeights,
  weights,
  variants: textVariants,
};

export default typography;
