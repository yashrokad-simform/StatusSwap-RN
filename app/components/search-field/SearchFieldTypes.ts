import { type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';

/**
 * Props for the SearchField component.
 * @property {string} value - current query.
 * @property {(text: string) => void} onChangeText - query change handler.
 * @property {() => void} [onClear] - handler for the clear affordance.
 * @property {string} [placeholder] - placeholder text (default 'Search').
 */
export interface SearchFieldProps
  extends Omit<TextInputProps, 'style' | 'value' | 'onChangeText'> {
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
}
