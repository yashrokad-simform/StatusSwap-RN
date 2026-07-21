import { type TextProps as RNTextProps } from 'react-native';
import { type ColorToken } from '../../theme';
import { textVariantsStyles } from './TextStyles';

export type TextVariant = keyof ReturnType<typeof textVariantsStyles>;

/**
 * Props for the Text component.
 * @property {TextVariant} [variant] - typography variant (default 'body').
 * @property {ColorToken} [color] - optional color-token override.
 */
export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: ColorToken;
}
