import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';

/**
 * Props for the ProgressBar component.
 * @property {number} [value] - progress from 0 to 1 (ignored when indeterminate).
 * @property {boolean} [indeterminate] - animated looping bar for unknown duration.
 * @property {ColorToken} [color] - fill color token (default 'primary').
 * @property {ColorToken} [trackColor] - track color token (default 'border').
 * @property {number} [height] - bar height (default from ComponentDefaults).
 */
export interface ProgressBarProps {
  value?: number;
  indeterminate?: boolean;
  color?: ColorToken;
  trackColor?: ColorToken;
  height?: number;
  style?: StyleProp<ViewStyle>;
}
