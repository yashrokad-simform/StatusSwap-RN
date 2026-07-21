import { StyleSheet } from 'react-native';
import { Colors, Typography, type ThemeMode } from '../../theme';

/**
 * Variant + default-color styles for the Text component. Each variant pulls its
 * metrics from the Typography scale and its color from the theme.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the variant style map.
 */
export const textVariantsStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    body: { ...Typography.bodyMedium, color: Colors[theme]?.textPrimary },
    bodyLarge: { ...Typography.bodyLarge, color: Colors[theme]?.textPrimary },
    bodyMedium: { ...Typography.bodyMedium, color: Colors[theme]?.textPrimary },
    bodySmall: { ...Typography.bodySmall, color: Colors[theme]?.textPrimary },
    button: { ...Typography.button, color: Colors[theme]?.textPrimary },
    caption: { ...Typography.caption, color: Colors[theme]?.textSecondary },
    captionMedium: { ...Typography.label, color: Colors[theme]?.textSecondary },
    display: { ...Typography.display, color: Colors[theme]?.textPrimary },
    error: { ...Typography.bodySmall, color: Colors[theme]?.error },
    h1: { ...Typography.h1, color: Colors[theme]?.textPrimary },
    h2: { ...Typography.h2, color: Colors[theme]?.textPrimary },
    h3: { ...Typography.h3, color: Colors[theme]?.textPrimary },
    h4: { ...Typography.h4, color: Colors[theme]?.textPrimary },
    header: { ...Typography.h1, color: Colors[theme]?.textPrimary },
    label: { ...Typography.label, color: Colors[theme]?.textSecondary },
    numericLarge: { ...Typography.numericLarge, color: Colors[theme]?.textPrimary },
    numericMedium: { ...Typography.numericMedium, color: Colors[theme]?.textPrimary },
    subtitle: { ...Typography.subtitle, color: Colors[theme]?.textSecondary },
    success: { ...Typography.bodySmall, color: Colors[theme]?.success },
    title: { ...Typography.title, color: Colors[theme]?.textPrimary }
  });
