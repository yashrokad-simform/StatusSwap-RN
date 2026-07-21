import { StyleSheet } from 'react-native';
import {
  Borders,
  Colors,
  Elevation,
  Layout,
  Radius,
  Spacing,
  ZIndex,
  type ThemeMode
} from '../../theme';

/**
 * Styles for the Toast component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const toastStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    card: {
      ...Elevation(theme).high,
      ...Borders(theme).subtle,
      alignItems: 'center',
      backgroundColor: Colors[theme]?.elevated,
      borderRadius: Radius.md,
      columnGap: Spacing.sm,
      flexDirection: 'row',
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm
    },
    container: {
      left: Layout.screenPaddingHorizontal,
      position: 'absolute',
      right: Layout.screenPaddingHorizontal,
      zIndex: ZIndex.toast
    },
    message: {
      flex: 1
    }
  });
