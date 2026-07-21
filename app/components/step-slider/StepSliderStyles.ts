import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Radius, scale, type ThemeMode } from '../../theme';

/**
 * Styles for the StepSlider.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const stepSliderStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    fill: {
      borderRadius: Radius.pill,
      height: scale(6),
      left: 0,
      position: 'absolute'
    },
    thumb: {
      backgroundColor: Colors[theme]?.textOnPrimary,
      borderRadius: Radius.pill,
      borderWidth: BorderWidth.medium,
      height: scale(26),
      marginLeft: scale(-13),
      position: 'absolute',
      top: scale(7),
      width: scale(26)
    },
    tick: {
      borderRadius: Radius.pill,
      height: scale(8),
      width: scale(8)
    },
    ticks: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      left: 0,
      position: 'absolute',
      right: 0
    },
    track: {
      backgroundColor: Colors[theme]?.border,
      borderRadius: Radius.pill,
      height: scale(6),
      width: '100%'
    },
    wrap: {
      height: scale(40),
      justifyContent: 'center'
    }
  });
