import { type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import { type ComponentDefaults } from '../../theme';
import { type IconName } from '../icon';

export type AvatarSize = keyof typeof ComponentDefaults.avatar | number;

/**
 * Props for the Avatar component. Resolution order: image -> initials -> icon.
 * @property {ImageSourcePropType} [source] - image source.
 * @property {string} [name] - used to derive initials when no image is set.
 * @property {IconName} [icon] - fallback glyph when no image or name (default 'user').
 * @property {AvatarSize} [size] - size token ('sm' | 'md' | 'lg' | 'xl') or raw number.
 */
export interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  icon?: IconName;
  size?: AvatarSize;
  style?: StyleProp<ViewStyle>;
}
