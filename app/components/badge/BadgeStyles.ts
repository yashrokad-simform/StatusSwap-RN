import { StyleSheet } from 'react-native';
import { ComponentDefaults, Radius } from '../../theme';

/**
 * Static styles for the Badge component (theme-independent; the background color
 * is applied inline from the `color` token in Badge.tsx).
 */
export const badgeStyles = StyleSheet.create({
  count: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: ComponentDefaults.badge.size,
    justifyContent: 'center',
    minWidth: ComponentDefaults.badge.size,
    paddingHorizontal: ComponentDefaults.badge.paddingHorizontal
  },
  dot: {
    borderRadius: Radius.pill,
    height: ComponentDefaults.badge.dotSize,
    width: ComponentDefaults.badge.dotSize
  }
});
