import { StyleSheet } from 'react-native';
import { Colors, Spacing, type ThemeMode } from '../../theme';

/**
 * Styles for the ConfirmationDialog component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const confirmationDialogStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    actions: {
      columnGap: Spacing.sm,
      flexDirection: 'row',
      justifyContent: 'flex-end'
    },
    destructive: {
      backgroundColor: Colors[theme]?.error
    }
  });
