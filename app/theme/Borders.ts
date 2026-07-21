import { StyleSheet } from 'react-native';
import Colors, { type ThemeMode } from './Colors';
import { scale } from './Metrics';

/** Reusable border-width tokens. */
export const BorderWidth = {
  none: 0,
  hairline: StyleSheet.hairlineWidth,
  thin: scale(1),
  medium: scale(1.5),
  thick: scale(2)
} as const;

/**
 * Reusable themed border styles. Spread into a themed styleSheet:
 * `...Borders(theme)`, then reference `styles.default` / `styles.focus` etc.
 * The return type is inferred, so keys are autocompleted and typo-checked.
 *
 * @param theme - current theme mode.
 * @returns a StyleSheet of border styles.
 */
export const Borders = (theme: ThemeMode) =>
  StyleSheet.create({
    default: {
      borderWidth: BorderWidth.thin,
      borderColor: Colors[theme]?.border
    },
    subtle: {
      borderWidth: BorderWidth.hairline,
      borderColor: Colors[theme]?.divider
    },
    divider: {
      borderBottomWidth: BorderWidth.thin,
      borderBottomColor: Colors[theme]?.divider
    },
    focus: {
      borderWidth: BorderWidth.medium,
      borderColor: Colors[theme]?.primary
    },
    error: {
      borderWidth: BorderWidth.thin,
      borderColor: Colors[theme]?.error
    }
  });
