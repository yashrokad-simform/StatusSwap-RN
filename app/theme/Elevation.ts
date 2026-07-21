import { StyleSheet } from 'react-native';
import Colors, { type ThemeMode } from './Colors';
import { scale } from './Metrics';

/**
 * Elevation / shadow levels. Themed because shadowColor depends on the mode, and
 * the neon glow variants use brand colors. Spread the result into a themed
 * styleSheet: `...Elevation(theme)`. The return type is inferred, so keys are
 * autocompleted and typo-checked at call sites (e.g. `Elevation(theme).glowMagenta`).
 *
 * NOTE: Android renders elevation with a solid system shadow and ignores
 * shadowColor, so the neon glow variants read best on iOS. On Android, pair a
 * glow with a subtle gradient or 1px brand border for an equivalent effect.
 *
 * @param theme - current theme mode.
 * @returns a StyleSheet of elevation levels.
 */
export const Elevation = (theme: ThemeMode) =>
  StyleSheet.create({
    none: {
      shadowColor: Colors[theme]?.transparent,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0
    },
    low: {
      shadowColor: Colors[theme]?.shadow,
      shadowOffset: { width: 0, height: scale(2) },
      shadowOpacity: 0.18,
      shadowRadius: scale(6),
      elevation: 2
    },
    medium: {
      shadowColor: Colors[theme]?.shadow,
      shadowOffset: { width: 0, height: scale(6) },
      shadowOpacity: 0.24,
      shadowRadius: scale(12),
      elevation: 6
    },
    high: {
      shadowColor: Colors[theme]?.shadow,
      shadowOffset: { width: 0, height: scale(12) },
      shadowOpacity: 0.32,
      shadowRadius: scale(24),
      elevation: 12
    },
    glowMagenta: {
      shadowColor: Colors[theme]?.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.55,
      shadowRadius: scale(18),
      elevation: 10
    },
    glowCyan: {
      shadowColor: Colors[theme]?.secondary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: scale(18),
      elevation: 10
    }
  });
