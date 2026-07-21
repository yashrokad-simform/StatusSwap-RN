import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';

/**
 * Props for the Badge component.
 * @property {number} [count] - numeric value; omit for a plain dot.
 * @property {boolean} [dot] - render a minimal dot instead of a count.
 * @property {ColorToken} [color] - background color token (default 'error').
 * @property {number} [max] - clamps count to `max+` (default 99).
 */
export interface BadgeProps {
  count?: number;
  dot?: boolean;
  color?: ColorToken;
  max?: number;
  style?: StyleProp<ViewStyle>;
}
