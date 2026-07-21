import { StyleSheet } from 'react-native';

/**
 * Static structural styles for the ProgressRing. Only literal values live here;
 * all size/color/rotation values are applied inline (they are dynamic).
 */
export const progressRingStyles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  clip: {
    left: 0,
    overflow: 'hidden',
    position: 'absolute',
    top: 0
  },
  pinTop: {
    position: 'absolute',
    top: 0
  },
  pinTopLeft: {
    left: 0,
    position: 'absolute',
    top: 0
  }
});
