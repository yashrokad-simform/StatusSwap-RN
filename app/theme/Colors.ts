/**
 * Colors — the single source of truth for every color token in the app.
 *
 * Consume ONLY via `Colors[theme]?.<token>` inside a themed `styleSheet(theme)`.
 * Never write a hex literal in a component (enforced by react-native/no-color-literals).
 *
 * Structure (mirrors the existing token architecture, extended for StatusSwap):
 * - `brandColors`   → brand + semantic hues, identical in light and dark
 * - `darkNeutrals`  → StatusSwap dark surfaces / text / borders / icons (production default)
 * - `lightNeutrals` → coherent light-mode companion
 *
 * Semantic usage (from the design brief):
 * - `primary` (magenta)  → primary CTA, active progress, usage ring
 * - `secondary` (cyan)   → secondary highlights, toggles
 * - `accent` (blue)      → supportive accents, links, audio/video secondary
 * - `success` (green)    → ready / success / approved ONLY
 * - `warning` (amber), `error` (coral), `info` (blue) → restrained status use
 */

// Brand & semantic hues that stay constant across modes.
type BrandKeys =
  | 'primary'
  | 'primaryPressed'
  | 'secondary'
  | 'secondaryPressed'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'textOnPrimary'
  | 'textOnAccent'
  | 'transparent'
  // legacy aliases kept so existing boilerplate components keep compiling
  | 'gray'
  | 'lightBlue'
  | 'pink'
  | 'orange'
  | 'red'
  | 'darkBlue'
  | 'green';

// Neutral tokens that change per mode.
type NeutralKeys =
  | 'background'
  | 'surface'
  | 'card'
  | 'elevated'
  | 'border'
  | 'divider'
  | 'textPrimary'
  | 'textSecondary'
  | 'textDisabled'
  | 'placeholder'
  | 'iconPrimary'
  | 'iconSecondary'
  | 'iconDisabled'
  | 'overlay'
  | 'shadow'
  | 'white'
  | 'black'
  | 'transparentWhite'
  | 'transparentBlack';

// Brand + semantic palette (same values in both themes).
const brandColors: Record<BrandKeys, string> = {
  primary: '#FF3BCB',
  primaryPressed: '#E22FB4',
  secondary: '#39D6FF',
  secondaryPressed: '#28C4ED',
  accent: '#4D7CFF',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#FF5A6B',
  info: '#4D7CFF',
  textOnPrimary: '#FFFFFF',
  textOnAccent: '#FFFFFF',
  transparent: 'transparent',
  // legacy aliases (migrate consumers to semantic tokens over time)
  gray: '#7B7B7B',
  lightBlue: '#3787FC',
  pink: '#BA25EB',
  orange: '#F39C3C',
  red: '#FF5A6B',
  darkBlue: '#374DFC',
  green: '#22C55E'
};

// StatusSwap dark surfaces (production default).
const darkNeutrals: Record<NeutralKeys, string> = {
  background: '#050816',
  surface: '#0B1020',
  card: '#10182B',
  elevated: '#10182B',
  border: '#1E293B',
  divider: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#A5B4C7',
  textDisabled: '#5B6B82',
  placeholder: '#6B7A90',
  iconPrimary: '#F8FAFC',
  iconSecondary: '#A5B4C7',
  iconDisabled: '#5B6B82',
  overlay: 'rgba(5, 8, 22, 0.72)',
  shadow: '#000000',
  white: '#000000', // adaptive/legacy: swaps in dark
  black: '#FFFFFF', // adaptive/legacy: swaps in dark
  transparentWhite: '#00000000',
  transparentBlack: '#FFFFFF00'
};

// Light-mode companion.
const lightNeutrals: Record<NeutralKeys, string> = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  elevated: '#FFFFFF',
  border: '#E2E8F0',
  divider: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textDisabled: '#94A3B8',
  placeholder: '#94A3B8',
  iconPrimary: '#0F172A',
  iconSecondary: '#475569',
  iconDisabled: '#94A3B8',
  overlay: 'rgba(15, 23, 42, 0.50)',
  shadow: '#0F172A',
  white: '#FFFFFF',
  black: '#000000',
  transparentWhite: '#FFFFFF00',
  transparentBlack: '#00000000'
};

// Combined per-mode color shape.
type ThemeColors = Record<BrandKeys, string> & Record<NeutralKeys, string>;

/**
 * Light theme object (brand hues + light neutrals).
 */
const light: ThemeColors = {
  ...brandColors,
  ...lightNeutrals
};

/**
 * Dark theme object (brand hues + dark neutrals) — StatusSwap production default.
 */
const dark: ThemeColors = {
  ...brandColors,
  ...darkNeutrals
};

export enum ThemeModeEnum {
  'light' = 'light',
  'dark' = 'dark',
  'system' = 'system'
}

export type ThemeMode = ThemeModeEnum.light | ThemeModeEnum.dark;

/** Every valid color-token key (brand + neutral). Use for typed `color` props. */
export type ColorToken = keyof typeof light;

export default { light, dark };
