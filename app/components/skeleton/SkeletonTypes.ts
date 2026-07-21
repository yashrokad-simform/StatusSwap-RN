import { type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';

export type SkeletonVariant = 'block' | 'text' | 'circle';

/**
 * Props for the Skeleton loading placeholder.
 * @property {SkeletonVariant} [variant] - shape preset (default 'block').
 * @property {DimensionValue} [width] - width (default '100%').
 * @property {number} [height] - height (variant-dependent default).
 * @property {number} [radius] - corner radius override.
 */
export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}
