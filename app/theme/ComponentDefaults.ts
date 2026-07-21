import { scale } from './Metrics';

/**
 * Default sizing / shape tokens for shared components. Components read these so
 * dimensions stay consistent and centrally tunable. Colors and typography are
 * intentionally NOT here — those come from Colors and Typography.
 *
 * Primary button height is 52 and card radius is 20-24, per the design brief.
 */
export const ComponentDefaults = {
  button: {
    heightSm: scale(40),
    height: scale(52),
    heightLg: scale(56),
    radius: scale(12),
    paddingHorizontal: scale(20),
    minWidth: scale(64),
    iconGap: scale(8)
  },
  input: {
    height: scale(52),
    radius: scale(12),
    paddingHorizontal: scale(16),
    borderWidth: scale(1),
    multilineMinHeight: scale(96)
  },
  card: {
    radius: scale(20),
    radiusLarge: scale(24),
    padding: scale(20),
    gap: scale(12)
  },
  chip: {
    height: scale(32),
    radius: scale(999),
    paddingHorizontal: scale(12),
    gap: scale(6)
  },
  listItem: {
    minHeight: scale(64),
    paddingVertical: scale(12),
    paddingHorizontal: scale(16),
    gap: scale(12)
  },
  header: {
    height: scale(56)
  },
  tabBar: {
    height: scale(64),
    iconSize: scale(24)
  },
  avatar: {
    sm: scale(32),
    md: scale(40),
    lg: scale(56),
    xl: scale(72)
  },
  iconButton: {
    small: scale(40),
    medium: scale(48),
    large: scale(56)
  },
  fab: {
    regular: scale(56),
    small: scale(44)
  },
  badge: {
    size: scale(18),
    dotSize: scale(10),
    paddingHorizontal: scale(5)
  },
  tag: {
    height: scale(22)
  },
  searchField: {
    height: scale(44)
  },
  slider: {
    trackHeight: scale(4),
    thumbSize: scale(24),
    tickSize: scale(6)
  },
  bottomSheet: {
    radius: scale(24),
    handleWidth: scale(40),
    handleHeight: scale(4)
  },
  progress: {
    barHeight: scale(6),
    ringSize: scale(120),
    ringStroke: scale(8)
  }
} as const;
