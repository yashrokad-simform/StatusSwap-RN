import { StyleSheet } from 'react-native';
import { Borders, Colors, ComponentDefaults, Opacity, Radius, type ColorToken, type ThemeMode } from '../../theme';
import { type IconButtonSize, type IconButtonVariant } from './IconButtonTypes';

/**
 * Returns the square dimension for a size, from the ComponentDefaults tokens.
 * @param {IconButtonSize} size - the size preset.
 * @returns {number} the width/height in scaled pixels.
 */
export const iconButtonDimension = (size: IconButtonSize): number => ComponentDefaults.iconButton[size];

/**
 * Resolves the icon color token for a variant.
 * @param {IconButtonVariant} variant - the button variant.
 * @returns {ColorToken} the icon color token.
 */
export const iconButtonColor = (variant: IconButtonVariant): ColorToken =>
  variant === 'solid' ? 'textOnPrimary' : 'iconPrimary';

/**
 * Static base layout styles for the IconButton (theme-independent).
 */
export const iconButtonBaseStyles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    justifyContent: 'center'
  },
  disabled: {
    opacity: Opacity.disabled
  },
  pressed: {
    opacity: Opacity.pressed
  }
});

/**
 * Background/border styles by variant.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the variant style map.
 */
export const iconButtonVariantStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    ghost: {
      backgroundColor: Colors[theme]?.transparent
    },
    outline: {
      ...Borders(theme).default,
      backgroundColor: Colors[theme]?.transparent
    },
    solid: {
      backgroundColor: Colors[theme]?.primary
    },
    tonal: {
      backgroundColor: Colors[theme]?.surface
    }
  });
