import { StyleSheet } from 'react-native';
import { Radius } from '../../theme';

/**
 * Static styles for the ProgressBar component (theme-independent).
 */
export const progressBarStyles = StyleSheet.create({
  fill: {
    borderRadius: Radius.pill,
    height: '100%'
  },
  track: {
    borderRadius: Radius.pill,
    overflow: 'hidden',
    width: '100%'
  }
});
