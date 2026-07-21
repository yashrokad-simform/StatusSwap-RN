import { StyleSheet } from 'react-native';
import { Borders, Colors, ComponentDefaults, Opacity, Spacing, type ColorToken, type ThemeMode } from '../../theme';
import { type ButtonVariant } from './ButtonTypes';

/**
 * Resolves the text/icon color token for a button variant.
 * @param {ButtonVariant} variant - the button variant.
 * @returns {ColorToken} the color token for label + spinner.
 */
export const buttonTextColor = (variant: ButtonVariant): ColorToken => {
  switch (variant) {
    case 'primary':
      return 'textOnPrimary';
    case 'secondary':
      return 'textPrimary';
    default:
      return 'primary';
  }
};

/** Static base layout styles shared by every button (theme-independent). */
export const buttonBaseStyles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: ComponentDefaults.button.radius,
    columnGap: ComponentDefaults.button.iconGap,
    flexDirection: 'row',
    justifyContent: 'center',
    minWidth: ComponentDefaults.button.minWidth
  },
  disabled: {
    opacity: Opacity.disabled
  },
  fullWidth: {
    width: '100%'
  },
  pressed: {
    opacity: Opacity.pressed
  }
});

/** Static height + horizontal padding presets by size (theme-independent). */
export const buttonSizeStyles = StyleSheet.create({
  large: {
    height: ComponentDefaults.button.heightLg,
    paddingHorizontal: Spacing.xl
  },
  medium: {
    height: ComponentDefaults.button.height,
    paddingHorizontal: Spacing.lg
  },
  small: {
    height: ComponentDefaults.button.heightSm,
    paddingHorizontal: Spacing.md
  }
});

/**
 * Background/border styles by variant.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the variant style map.
 */
export const buttonVariantStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    ghost: {
      backgroundColor: Colors[theme]?.transparent
    },
    outline: {
      ...Borders(theme).default,
      backgroundColor: Colors[theme]?.transparent
    },
    primary: {
      backgroundColor: Colors[theme]?.primary
    },
    secondary: {
      ...Borders(theme).default,
      backgroundColor: Colors[theme]?.surface
    },
    text: {
      backgroundColor: Colors[theme]?.transparent,
      minWidth: 0,
      paddingHorizontal: Spacing.xs
    }
  });
