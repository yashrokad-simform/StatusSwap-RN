import { StyleSheet } from 'react-native';
import { Colors, Elevation, Layout, Radius, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the Modal component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const modalStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    backdrop: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.overlay,
      flex: 1,
      justifyContent: 'center',
      padding: Spacing.xl
    },
    content: {
      ...Elevation(theme).high,
      backgroundColor: Colors[theme]?.elevated,
      borderRadius: Radius['2xl'],
      maxWidth: Layout.maxContentWidth,
      padding: Spacing.xl,
      rowGap: Spacing.md,
      width: '100%'
    }
  });
