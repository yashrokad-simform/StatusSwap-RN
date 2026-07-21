import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

/**
 * Props for the ListItem component.
 * @property {string} title - primary text.
 * @property {string} [subtitle] - secondary text below the title.
 * @property {ReactNode} [leading] - element on the left (icon/avatar/thumbnail).
 * @property {ReactNode} [trailing] - element on the right (chip/value/actions).
 * @property {boolean} [chevron] - shows a right chevron affordance.
 * @property {boolean} [selected] - selected/active state.
 * @property {boolean} [disabled] - disables an interactive row.
 * @property {() => void} [onPress] - makes the row tappable when provided.
 */
export interface ListItemProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  chevron?: boolean;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}
