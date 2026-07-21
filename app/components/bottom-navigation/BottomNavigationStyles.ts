import { StyleSheet } from 'react-native';
import {
  BorderWidth,
  Colors,
  ComponentDefaults,
  Elevation,
  Radius,
  Spacing,
  scale,
  type ThemeMode
} from '../../theme';

/**
 * Styles for the BottomNavigation component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const bottomNavigationStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    badge: {
      position: 'absolute',
      right: scale(-10),
      top: scale(-6)
    },
    base: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderTopColor: Colors[theme]?.divider,
      borderTopWidth: BorderWidth.hairline,
      flexDirection: 'row',
      height: ComponentDefaults.tabBar.height,
      justifyContent: 'space-around'
    },
    iconWrap: {
      alignItems: 'center',
      justifyContent: 'center'
    },
    primaryButton: {
      ...Elevation(theme).glowMagenta,
      alignItems: 'center',
      backgroundColor: Colors[theme]?.primary,
      borderRadius: Radius.pill,
      height: scale(48),
      justifyContent: 'center',
      width: scale(48)
    },
    tab: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      rowGap: Spacing.xxs
    }
  });
