import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';
import { type IconName } from '../icon';

/**
 * Props for the StatisticCard component.
 * @property {string} label - metric label (e.g., 'Audio minutes').
 * @property {string} value - pre-formatted value (e.g., '42').
 * @property {string} [unit] - unit suffix (e.g., 'min').
 * @property {IconName} [icon] - optional leading glyph.
 * @property {ColorToken} [accent] - accent token for icon/progress (default 'primary').
 * @property {number} [progress] - 0..1; renders a ProgressBar when provided.
 * @property {string} [caption] - small helper line under the value.
 */
export interface StatisticCardProps {
  label: string;
  value: string;
  unit?: string;
  icon?: IconName;
  accent?: ColorToken;
  progress?: number;
  caption?: string;
  style?: StyleProp<ViewStyle>;
}
