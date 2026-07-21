import { type StyleProp, type ViewStyle } from 'react-native';
import { type ColorToken } from '../../theme';

/**
 * Props for the StepSlider (discrete slider with visible tick marks).
 * @property {number} value - current step.
 * @property {(value: number) => void} onChange - change handler.
 * @property {number} [min] - minimum step (default 1).
 * @property {number} [max] - maximum step (default 6).
 * @property {ColorToken} [color] - active fill/thumb color token (default 'primary').
 * @property {string} [accessibilityLabel] - a11y label.
 */
export interface StepSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  color?: ColorToken;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}
