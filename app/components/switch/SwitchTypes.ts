import { type StyleProp, type ViewStyle } from 'react-native';

/**
 * Props for the Switch (on/off toggle).
 * @property {boolean} value - current on/off state.
 * @property {(value: boolean) => void} onValueChange - change handler.
 * @property {boolean} [disabled] - disables interaction.
 * @property {string} [accessibilityLabel] - a11y label.
 */
export interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}
