import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import { type IconName } from '../icon';

/**
 * Props for the EmptyState component.
 * @property {IconName} [icon] - illustrative glyph (default 'inbox').
 * @property {string} title - primary message.
 * @property {string} [description] - supporting message.
 * @property {ReactNode} [action] - optional CTA (usually a Button).
 */
export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
}
