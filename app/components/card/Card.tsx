import React, { memo, forwardRef } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Spacing } from '../../theme';
import { cardBaseStyles, cardVariantStyles } from './CardStyles';
import { type CardProps } from './CardTypes';

/**
 * A themed surface container. Renders as a Pressable when `onPress` is supplied,
 * otherwise a plain View. Enforces a single hero card per screen by convention.
 * @param {CardProps} props - the props for the Card component.
 * @returns {React.ReactElement} A React Element.
 */
const Card = forwardRef<View, CardProps>(
  ({ children, variant = 'default', padding = 'lg', radius, onPress, disabled = false, style }, ref) => {
    const { styles: base } = useTheme(cardBaseStyles);
    const { styles: variants } = useTheme(cardVariantStyles);

    const paddingValue = typeof padding === 'number' ? padding : Spacing[padding];
    const overrides = { padding: paddingValue, ...(radius === undefined ? {} : { borderRadius: radius }) };

    if (onPress) {
      return (
        <Pressable
          ref={ref}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          disabled={disabled}
          style={({ pressed }) => [
            base.base,
            variants[variant],
            overrides,
            pressed && base.pressed,
            disabled && base.disabled,
            style
          ]}
          onPress={onPress}
        >
          {children}
        </Pressable>
      );
    }

    return (
      <View ref={ref} style={[base.base, variants[variant], overrides, style]}>
        {children}
      </View>
    );
  }
);

Card.displayName = 'Card';

export default memo(Card);
