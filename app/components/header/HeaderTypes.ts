import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

export type HeaderVariant = 'default' | 'large' | 'transparent';

/**
 * Props for the Header component.
 * @property {string} [title] - primary title text.
 * @property {string} [subtitle] - secondary line under the title.
 * @property {boolean} [showBack] - renders a back affordance on the left.
 * @property {() => void} [onBack] - back press handler.
 * @property {ReactNode} [leading] - custom left element (ignored when showBack is true).
 * @property {ReactNode} [rightActions] - right-aligned actions (icons, avatar, etc.).
 * @property {HeaderVariant} [variant] - visual variant (default 'default').
 */
export interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  leading?: ReactNode;
  rightActions?: ReactNode;
  variant?: HeaderVariant;
  style?: StyleProp<ViewStyle>;
}
