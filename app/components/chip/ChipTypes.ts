import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';
import { type IconName } from '../icon';

export type ChipVariant = 'assist' | 'filter' | 'status';

/**
 * Props for the Chip component.
 * @property {string} label - chip text.
 * @property {ChipVariant} [variant] - behavior/appearance (default 'assist').
 * @property {boolean} [selected] - selected state (filter/assist).
 * @property {ColorToken} [color] - accent for the 'status' variant (default 'textSecondary').
 * @property {IconName} [leftIcon] - optional leading glyph.
 * @property {boolean} [disabled] - disables interaction and dims the chip.
 * @property {() => void} [onPress] - press handler (makes the chip tappable).
 * @property {() => void} [onRemove] - shows a close affordance and handles removal.
 */
export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  color?: ColorToken;
  leftIcon?: IconName;
  disabled?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  style?: StyleProp<ViewStyle>;
}
