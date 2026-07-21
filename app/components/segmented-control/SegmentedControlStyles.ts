import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Radius, Spacing, scale, type ThemeMode } from '../../theme';

/**
 * Styles for the SegmentedControl.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const segmentedControlStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    active: {
      backgroundColor: Colors[theme]?.accent
    },
    container: {
      backgroundColor: Colors[theme]?.surface,
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.md,
      borderWidth: BorderWidth.thin,
      flexDirection: 'row',
      padding: Spacing.xxs
    },
    segment: {
      alignItems: 'center',
      borderRadius: Radius.sm,
      flex: 1,
      height: scale(38),
      justifyContent: 'center'
    }
  });
