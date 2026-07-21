import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the Divider component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const dividerStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    horizontal: {
      backgroundColor: Colors[theme]?.divider,
      height: BorderWidth.hairline,
      width: '100%'
    },
    labelRow: {
      alignItems: 'center',
      columnGap: Spacing.sm,
      flexDirection: 'row',
      width: '100%'
    },
    line: {
      backgroundColor: Colors[theme]?.divider,
      flex: 1,
      height: BorderWidth.hairline
    },
    vertical: {
      alignSelf: 'stretch',
      backgroundColor: Colors[theme]?.divider,
      width: BorderWidth.hairline
    }
  });
