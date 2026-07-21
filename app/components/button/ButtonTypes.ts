import { type ReactNode } from 'react';
import {
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle
} from 'react-native';
import { buttonVariantStyles } from './ButtonStyles';

export type ButtonVariant = keyof ReturnType<typeof buttonVariantStyles>;

export type ButtonSize = 'small' | 'medium' | 'large';

/**
 * Props for the Button component.
 * @property {string} title - button label.
 * @property {ButtonVariant} [variant] - visual variant (default 'primary').
 * @property {ButtonSize} [size] - height/padding preset (default 'medium').
 * @property {boolean} [loading] - shows a spinner and blocks presses.
 * @property {boolean} [disabled] - disables the button.
 * @property {boolean} [fullWidth] - stretches to the container width.
 * @property {ReactNode} [leftIcon] - element rendered before the label.
 * @property {ReactNode} [rightIcon] - element rendered after the label.
 */
export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
}
