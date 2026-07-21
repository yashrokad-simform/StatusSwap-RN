import { scale } from './Metrics';

/**
 * Screen-level layout constants (iOS-safe values from the design brief:
 * top safe area 56, bottom safe area 34, side padding 20).
 */
export const Layout = {
  screenPaddingHorizontal: scale(20),
  screenPaddingVertical: scale(16),
  safeAreaTop: scale(56),
  safeAreaBottom: scale(34),
  maxContentWidth: 480,
  webTwoColumnBreakpoint: 768
} as const;

/** Standard hit target padding for small touchables. */
export const HitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;

/** Stacking order for layered UI (sheets, modals, toasts, tooltips). */
export const ZIndex = {
  base: 0,
  dropdown: 10,
  sticky: 100,
  header: 200,
  overlay: 1000,
  modal: 1100,
  toast: 1200,
  tooltip: 1300
} as const;
