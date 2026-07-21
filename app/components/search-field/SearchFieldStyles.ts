import { StyleSheet } from 'react-native';
import { Colors, ComponentDefaults, Radius, Spacing, Typography, type ThemeMode } from '../../theme';

/**
 * Styles for the SearchField component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const searchFieldStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.pill,
      columnGap: Spacing.sm,
      flexDirection: 'row',
      height: ComponentDefaults.searchField.height,
      paddingHorizontal: Spacing.md,
      width: '100%'
    },
    input: {
      ...Typography.bodyMedium,
      color: Colors[theme]?.textPrimary,
      flex: 1,
      padding: 0
    }
  });
