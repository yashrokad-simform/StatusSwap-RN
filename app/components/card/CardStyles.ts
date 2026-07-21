import { StyleSheet } from 'react-native';
import { Borders, Colors, ComponentDefaults, Elevation, Opacity, type ThemeMode } from '../../theme';

/**
 * Base styles for the Card component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the base style map.
 */
export const cardBaseStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      backgroundColor: Colors[theme]?.card,
      borderRadius: ComponentDefaults.card.radius,
      overflow: 'hidden',
      padding: ComponentDefaults.card.padding
    },
    disabled: {
      opacity: Opacity.disabled
    },
    pressed: {
      opacity: Opacity.hover
    }
  });

/**
 * Surface treatment by variant.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the variant style map.
 */
export const cardVariantStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    default: {
      backgroundColor: Colors[theme]?.card
    },
    elevated: {
      ...Elevation(theme).medium,
      backgroundColor: Colors[theme]?.elevated
    },
    hero: {
      ...Elevation(theme).glowMagenta,
      ...Borders(theme).focus,
      backgroundColor: Colors[theme]?.elevated
    },
    outlined: {
      ...Borders(theme).default,
      backgroundColor: Colors[theme]?.surface
    }
  });
