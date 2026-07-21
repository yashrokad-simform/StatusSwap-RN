import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';

export type TagVariant = 'solid' | 'subtle';

/**
 * Props for the Tag component (a non-interactive label pill).
 * @property {string} label - tag text.
 * @property {TagVariant} [variant] - fill style (default 'subtle').
 * @property {ColorToken} [color] - accent color token (default 'accent').
 */
export interface TagProps {
  label: string;
  variant?: TagVariant;
  color?: ColorToken;
  style?: StyleProp<ViewStyle>;
}
