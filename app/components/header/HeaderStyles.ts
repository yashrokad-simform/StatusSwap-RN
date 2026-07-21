import { StyleSheet } from 'react-native';
import { Colors, ComponentDefaults, Layout, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the Header component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const headerStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.background,
      columnGap: Spacing.sm,
      flexDirection: 'row',
      minHeight: ComponentDefaults.header.height,
      paddingHorizontal: Layout.screenPaddingHorizontal
    },
    content: {
      flex: 1,
      rowGap: Spacing.xxs
    },
    large: {
      paddingVertical: Spacing.md
    },
    rightActions: {
      alignItems: 'center',
      columnGap: Spacing.xs,
      flexDirection: 'row'
    },
    transparent: {
      backgroundColor: Colors[theme]?.transparent
    }
  });
