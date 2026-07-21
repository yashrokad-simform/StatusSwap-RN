/**
 * Opacity tokens for disabled / pressed / overlay states. Use these instead of
 * raw opacity numbers so interaction feedback stays consistent across components.
 */
export const Opacity = {
  none: 0,
  disabled: 0.4,
  muted: 0.6,
  pressed: 0.7,
  hover: 0.85,
  overlay: 0.72,
  full: 1
} as const;

export type OpacityToken = keyof typeof Opacity;
