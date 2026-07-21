import { type StyleProp, type TextInputProps, type TextStyle, type ViewStyle } from 'react-native';
import { type IconName } from '../icon';

/**
 * Props for the Input component (the base text field). Extends TextInputProps, so
 * `value`, `onChangeText`, `keyboardType`, `secureTextEntry`, `multiline`, etc. are
 * all supported directly — this single component covers text/password/email/number/
 * phone/multiline via props.
 * @property {string} [label] - label rendered above the field.
 * @property {string} [helperText] - helper text below the field.
 * @property {string} [error] - error text; when set, styles the field as invalid.
 * @property {IconName} [leftIcon] - leading glyph.
 * @property {IconName} [rightIcon] - trailing glyph.
 * @property {() => void} [onRightIconPress] - handler for the trailing glyph.
 * @property {string} [rightIconAccessibilityLabel] - a11y label for the trailing glyph button.
 * @property {boolean} [showPasswordToggle] - renders an eye toggle for secure fields.
 */
export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  rightIconAccessibilityLabel?: string;
  showPasswordToggle?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}
