import { StyleSheet } from 'react-native';
import { Colors, ComponentDefaults, Elevation, Opacity, Radius, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the FAB, including the neon magenta glow.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const fabStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      ...Elevation(theme).glowMagenta,
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: Radius.pill,
      columnGap: Spacing.xs,
      flexDirection: 'row',
      justifyContent: 'center'
    },
    disabled: {
      opacity: Opacity.disabled
    },
    extended: {
      paddingHorizontal: Spacing.lg
    },
    pressed: {
      opacity: Opacity.pressed
    },
    regular: {
      height: ComponentDefaults.fab.regular,
      minWidth: ComponentDefaults.fab.regular
    },
    small: {
      height: ComponentDefaults.fab.small,
      minWidth: ComponentDefaults.fab.small
    }
  });
