import React, { memo, forwardRef } from 'react';
import { Text as RNText } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { textVariantsStyles } from './TextStyles';
import { type TextProps } from './TextTypes';

/**
 * A customizable, theme-aware Text component with variant-based styling.
 * @param {TextProps} props - the props for the Text component.
 * @returns {React.ReactElement} A styled Text element.
 */
const Text = forwardRef<React.ElementRef<typeof RNText>, TextProps>(
  ({ variant = 'body', color, style, children, ...rest }, ref) => {
    const { styles, theme } = useTheme(textVariantsStyles);
    const colorStyle = color ? { color: Colors[theme]?.[color] } : undefined;

    return (
      <RNText ref={ref} style={[styles[variant], colorStyle, style]} {...rest}>
        {children}
      </RNText>
    );
  }
);

Text.displayName = 'Text';

export default memo(Text);
