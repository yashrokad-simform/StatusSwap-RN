import {
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle
} from 'react-native';
import { type IconName } from '../icon';
import { iconButtonVariantStyles } from './IconButtonStyles';

export type IconButtonVariant = keyof ReturnType<typeof iconButtonVariantStyles>;

export type IconButtonSize = 'small' | 'medium' | 'large';

/**
 * Props for the IconButton component.
 * @property {IconName} name - Feather glyph rendered inside the button.
 * @property {string} accessibilityLabel - required label for the icon-only control.
 * @property {IconButtonVariant} [variant] - visual variant (default 'ghost').
 * @property {IconButtonSize} [size] - size preset (default 'medium').
 * @property {boolean} [disabled] - disables the button.
 */
export interface IconButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  name: IconName;
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
}
