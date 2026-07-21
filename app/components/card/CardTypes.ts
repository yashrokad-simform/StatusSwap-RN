import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import { type SpacingToken } from '../../theme';
import { cardVariantStyles } from './CardStyles';

export type CardVariant = keyof ReturnType<typeof cardVariantStyles>;

/**
 * Props for the Card component.
 * @property {ReactNode} children - card content.
 * @property {CardVariant} [variant] - surface treatment (default 'default').
 * @property {SpacingToken | number} [padding] - inner padding token or raw value (default 'lg').
 * @property {number} [radius] - corner radius override.
 * @property {() => void} [onPress] - makes the card tappable when provided.
 * @property {boolean} [disabled] - disables an interactive card.
 */
export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  padding?: SpacingToken | number;
  radius?: number;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}
