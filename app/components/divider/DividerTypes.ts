import { type StyleProp, type ViewStyle } from 'react-native';

/**
 * Props for the Divider component.
 * @property {boolean} [vertical] - render a vertical rule (default false).
 * @property {number} [inset] - horizontal inset applied to a horizontal divider.
 * @property {string} [label] - optional centered label with a rule on each side.
 */
export interface DividerProps {
  vertical?: boolean;
  inset?: number;
  label?: string;
  style?: StyleProp<ViewStyle>;
}
