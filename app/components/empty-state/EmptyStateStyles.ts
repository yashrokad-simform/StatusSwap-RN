import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, scale, type ThemeMode } from '../../theme';

/**
 * Styles for the EmptyState component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const emptyStateStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: Spacing.xl,
      rowGap: Spacing.md
    },
    description: {
      textAlign: 'center'
    },
    iconWrap: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.pill,
      height: scale(72),
      justifyContent: 'center',
      width: scale(72)
    },
    textGroup: {
      alignItems: 'center',
      rowGap: Spacing.xs
    },
    title: {
      textAlign: 'center'
    }
  });
