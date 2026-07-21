import { StyleSheet } from 'react-native';
import { Borders, Colors, ComponentDefaults, Opacity, type ThemeMode } from '../../theme';

/**
 * Styles for the Chip component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const chipStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      ...Borders(theme).default,
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: ComponentDefaults.chip.radius,
      columnGap: ComponentDefaults.chip.gap,
      flexDirection: 'row',
      height: ComponentDefaults.chip.height,
      paddingHorizontal: ComponentDefaults.chip.paddingHorizontal
    },
    disabled: {
      opacity: Opacity.disabled
    },
    pressed: {
      opacity: Opacity.pressed
    },
    selected: {
      backgroundColor: Colors[theme]?.primary,
      borderColor: Colors[theme]?.primary
    }
  });
