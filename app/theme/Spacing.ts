import { scale } from './Metrics';

/** Base grid unit — an 8pt system with a 4px half-step. */
export const SPACE_UNIT = 8;

/**
 * Returns a scaled multiple of the base unit. `space(2)` = 16 (scaled).
 * @param multiplier - number of base units.
 * @returns scaled pixel value.
 */
export const space = (multiplier: number): number => scale(SPACE_UNIT * multiplier);

/**
 * Named spacing tokens on a 4px grid realizing an 8pt system.
 * Use these for padding, margin, and gap — never a raw pixel number.
 */
export const Spacing = {
  none: 0,
  xxs: scale(4),
  xs: scale(8),
  sm: scale(12),
  md: scale(16),
  lg: scale(20),
  xl: scale(24),
  '2xl': scale(32),
  '3xl': scale(40),
  '4xl': scale(48),
  '5xl': scale(64)
} as const;

export type SpacingToken = keyof typeof Spacing;
