import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';

/**
 * Props for the ProgressRing component.
 * @property {number} [value] - progress from 0 to 1.
 * @property {number} [size] - outer diameter (default from ComponentDefaults).
 * @property {number} [stroke] - ring thickness (default from ComponentDefaults).
 * @property {ColorToken} [color] - progress color token (default 'primary').
 * @property {ColorToken} [trackColor] - unfilled track token (default 'border').
 * @property {ColorToken} [holeColor] - center hole color token (default 'background').
 * @property {ReactNode} [children] - centered content (e.g., a value label).
 */
export interface ProgressRingProps {
  value?: number;
  size?: number;
  stroke?: number;
  color?: ColorToken;
  trackColor?: ColorToken;
  holeColor?: ColorToken;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}
