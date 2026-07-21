import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Opacity, Radius, scale, type ThemeMode } from '../../theme';

/**
 * Styles for the Switch.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const switchStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    disabled: {
      opacity: Opacity.disabled
    },
    thumb: {
      backgroundColor: Colors[theme]?.textOnPrimary,
      borderRadius: Radius.pill,
      height: scale(24),
      width: scale(24)
    },
    track: {
      borderRadius: Radius.pill,
      borderWidth: BorderWidth.thin,
      height: scale(30),
      justifyContent: 'center',
      paddingHorizontal: scale(3),
      width: scale(52)
    }
  });
