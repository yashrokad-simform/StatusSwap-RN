import { StyleSheet } from 'react-native';
import { Colors, ComponentDefaults, Opacity, Spacing, Typography, type ThemeMode } from '../../theme';

/**
 * Styles for the Input component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const inputStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    container: {
      rowGap: Spacing.xxs,
      width: '100%'
    },
    disabled: {
      opacity: Opacity.disabled
    },
    fieldRow: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: ComponentDefaults.input.radius,
      borderWidth: ComponentDefaults.input.borderWidth,
      columnGap: Spacing.sm,
      flexDirection: 'row',
      height: ComponentDefaults.input.height,
      paddingHorizontal: ComponentDefaults.input.paddingHorizontal
    },
    fieldRowMultiline: {
      alignItems: 'flex-start',
      height: undefined,
      minHeight: ComponentDefaults.input.multilineMinHeight,
      paddingVertical: Spacing.sm
    },
    input: {
      ...Typography.bodyMedium,
      color: Colors[theme]?.textPrimary,
      flex: 1,
      padding: 0
    },
    inputMultiline: {
      textAlignVertical: 'top'
    }
  });
