import { Feather } from '@expo/vector-icons';
import { type ComponentProps } from 'react';
import { type StyleProp, type TextStyle } from 'react-native';
import { type ColorToken, type IconSizeToken } from '../../theme';

export type IconName = ComponentProps<typeof Feather>['name'];

/**
 * Props for the Icon component.
 * @property {IconName} name - Feather glyph name.
 * @property {IconSizeToken | number} [size] - a size token (default 'md') or raw number.
 * @property {ColorToken} [color] - a color token (default 'iconPrimary').
 * @property {StyleProp<TextStyle>} [style] - optional style override.
 */
export interface IconProps {
  name: IconName;
  size?: IconSizeToken | number;
  color?: ColorToken;
  style?: StyleProp<TextStyle>;
}
