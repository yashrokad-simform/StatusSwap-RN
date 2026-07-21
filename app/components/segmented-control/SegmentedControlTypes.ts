import { type StyleProp, type ViewStyle } from 'react-native';

/** A single segment option. */
export interface SegmentOption {
  label: string;
  value: string;
}

/**
 * Props for the SegmentedControl.
 * @property {SegmentOption[]} options - the segments.
 * @property {string} value - selected value.
 * @property {(value: string) => void} onChange - change handler.
 */
export interface SegmentedControlProps {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  style?: StyleProp<ViewStyle>;
}
