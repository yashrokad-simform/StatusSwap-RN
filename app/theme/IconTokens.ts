import { scale } from './Metrics';

/**
 * Icon system.
 *
 * Library: @expo/vector-icons (already a dependency). Standardize on ONE outline
 * family (e.g. Feather or Ionicons-outline) and use it consistently — no
 * skeuomorphic styles. Flags and brand logos are separate image/SVG assets, not
 * icon-font glyphs.
 *
 * Colors: use Colors[theme]?.iconPrimary | iconSecondary | iconDisabled, or a
 * semantic hue (primary / secondary / success / warning / error) for status icons.
 */
export const IconSize = {
  xs: scale(16),
  sm: scale(20),
  md: scale(24),
  lg: scale(28),
  xl: scale(32),
  '2xl': scale(40)
} as const;

export type IconSizeToken = keyof typeof IconSize;
