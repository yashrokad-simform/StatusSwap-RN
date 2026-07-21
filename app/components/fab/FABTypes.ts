import {
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle
} from 'react-native';
import { type IconName } from '../icon';

export type FABSize = 'regular' | 'small';

/**
 * Props for the FAB (floating action button) component.
 * @property {IconName} name - Feather glyph rendered in the FAB.
 * @property {string} accessibilityLabel - required label for the control.
 * @property {string} [label] - optional label; when set the FAB renders extended.
 * @property {FABSize} [size] - size preset (default 'regular').
 * @property {boolean} [disabled] - disables the FAB.
 */
export interface FABProps extends Omit<PressableProps, 'style' | 'children'> {
  name: IconName;
  accessibilityLabel: string;
  label?: string;
  size?: FABSize;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
}
