import { StyleSheet } from 'react-native';
import { ComponentDefaults, Radius, Spacing } from '../../theme';

/**
 * Static styles for the Tag component (theme-independent; the background color
 * is applied inline from the `color` token in Tag.tsx).
 */
export const tagStyles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: Radius.sm,
    height: ComponentDefaults.tag.height,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs
  }
});
