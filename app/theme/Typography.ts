import { StyleSheet, type TextStyle } from 'react-native';
import { scale } from './Metrics';

/**
 * Font families — Inter. Weight is conveyed through the family name (RN convention).
 * REQUIRES the matching .ttf files to be registered via expo-font before these render;
 * until the fonts are loaded, RN falls back to the platform system font.
 *
 * Expected loaded font keys: 'Inter-Regular', 'Inter-Medium', 'Inter-SemiBold', 'Inter-Bold'.
 */
export const FontFamily = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semiBold: 'Inter-SemiBold',
  bold: 'Inter-Bold'
} as const;

export type TypographyVariant =
  | 'display'
  | 'numericLarge'
  | 'numericMedium'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'title'
  | 'subtitle'
  | 'bodyLarge'
  | 'bodyMedium'
  | 'bodySmall'
  | 'caption'
  | 'label'
  | 'button';

// Font sizes/line-heights use scale(n, true) to avoid ceil rounding on type.
const typography: Record<TypographyVariant, TextStyle> = {
  display: {
    fontFamily: FontFamily.bold,
    fontSize: scale(40, true),
    fontWeight: '700',
    lineHeight: scale(48, true),
    letterSpacing: scale(-0.5, true)
  },
  numericLarge: {
    fontFamily: FontFamily.bold,
    fontSize: scale(52, true),
    fontWeight: '700',
    lineHeight: scale(56, true),
    letterSpacing: scale(-1, true)
  },
  numericMedium: {
    fontFamily: FontFamily.bold,
    fontSize: scale(40, true),
    fontWeight: '700',
    lineHeight: scale(44, true),
    letterSpacing: scale(-0.5, true)
  },
  h1: {
    fontFamily: FontFamily.bold,
    fontSize: scale(28, true),
    fontWeight: '700',
    lineHeight: scale(34, true),
    letterSpacing: scale(-0.3, true)
  },
  h2: {
    fontFamily: FontFamily.semiBold,
    fontSize: scale(22, true),
    fontWeight: '600',
    lineHeight: scale(28, true),
    letterSpacing: scale(-0.2, true)
  },
  h3: {
    fontFamily: FontFamily.semiBold,
    fontSize: scale(20, true),
    fontWeight: '600',
    lineHeight: scale(26, true),
    letterSpacing: 0
  },
  h4: {
    fontFamily: FontFamily.semiBold,
    fontSize: scale(16, true),
    fontWeight: '600',
    lineHeight: scale(22, true),
    letterSpacing: 0
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: scale(18, true),
    fontWeight: '600',
    lineHeight: scale(24, true),
    letterSpacing: 0
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize: scale(16, true),
    fontWeight: '500',
    lineHeight: scale(22, true),
    letterSpacing: 0
  },
  bodyLarge: {
    fontFamily: FontFamily.regular,
    fontSize: scale(18, true),
    fontWeight: '400',
    lineHeight: scale(26, true),
    letterSpacing: 0
  },
  bodyMedium: {
    fontFamily: FontFamily.medium,
    fontSize: scale(16, true),
    fontWeight: '500',
    lineHeight: scale(24, true),
    letterSpacing: 0
  },
  bodySmall: {
    fontFamily: FontFamily.regular,
    fontSize: scale(14, true),
    fontWeight: '400',
    lineHeight: scale(20, true),
    letterSpacing: 0
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: scale(12, true),
    fontWeight: '400',
    lineHeight: scale(16, true),
    letterSpacing: scale(0.2, true)
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: scale(12, true),
    fontWeight: '500',
    lineHeight: scale(16, true),
    letterSpacing: scale(0.4, true)
  },
  button: {
    fontFamily: FontFamily.semiBold,
    fontSize: scale(16, true),
    fontWeight: '600',
    lineHeight: scale(20, true),
    letterSpacing: scale(0.2, true)
  }
};

/**
 * Registered typography styles. Compose into a themed styleSheet or apply to the
 * shared `Text` component's `variant` mapping.
 */
export const Typography = StyleSheet.create(typography);
