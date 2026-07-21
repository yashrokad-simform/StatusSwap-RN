import { StyleSheet } from 'react-native';
import { Colors, ComponentDefaults, Opacity, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the ListItem component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const listItemStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.transparent,
      columnGap: ComponentDefaults.listItem.gap,
      flexDirection: 'row',
      minHeight: ComponentDefaults.listItem.minHeight,
      paddingHorizontal: ComponentDefaults.listItem.paddingHorizontal,
      paddingVertical: ComponentDefaults.listItem.paddingVertical
    },
    content: {
      flex: 1,
      rowGap: Spacing.xxs
    },
    disabled: {
      opacity: Opacity.disabled
    },
    pressed: {
      backgroundColor: Colors[theme]?.surface
    },
    selected: {
      backgroundColor: Colors[theme]?.surface
    }
  });
