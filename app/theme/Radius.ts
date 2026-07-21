import { scale } from './Metrics';

/**
 * Border-radius tokens. Card surfaces use `xl`/`2xl` (20-24) per the design brief.
 * Pills/round elements use `pill`.
 */
export const Radius = {
  none: 0,
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(20),
  '2xl': scale(24),
  pill: scale(999)
} as const;

export type RadiusToken = keyof typeof Radius;
