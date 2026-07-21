import { StyleSheet } from 'react-native';
import { Colors, Radius, type ThemeMode } from '../../theme';

/**
 * Styles for the Avatar component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const avatarStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.pill,
      justifyContent: 'center',
      overflow: 'hidden'
    },
    image: {
      height: '100%',
      width: '100%'
    }
  });
