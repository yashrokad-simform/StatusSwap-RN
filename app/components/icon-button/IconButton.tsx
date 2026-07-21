import React, { memo, forwardRef } from 'react';
import { Pressable, type View } from 'react-native';
import { useTheme } from '../../hooks';
import { HitSlop } from '../../theme';
import { Icon } from '../icon';
import {
  iconButtonBaseStyles,
  iconButtonColor,
  iconButtonDimension,
  iconButtonVariantStyles
} from './IconButtonStyles';
import { type IconButtonProps } from './IconButtonTypes';

/**
 * A tappable, theme-aware icon-only button. Requires an accessibilityLabel.
 * A hitSlop keeps the effective touch target comfortable at the small size.
 * @param {IconButtonProps} props - the props for the IconButton component.
 * @returns {React.ReactElement} A React Element.
 */
const IconButton = forwardRef<View, IconButtonProps>(
  ({ name, accessibilityLabel, variant = 'ghost', size = 'medium', disabled = false, onPress, style, ...rest }, ref) => {
    const { styles: variants } = useTheme(iconButtonVariantStyles);

    const dimension = iconButtonDimension(size);

    return (
      <Pressable
        ref={ref}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        hitSlop={HitSlop}
        style={({ pressed }) => [
          iconButtonBaseStyles.base,
          { height: dimension, width: dimension },
          variants[variant],
          pressed && iconButtonBaseStyles.pressed,
          disabled && iconButtonBaseStyles.disabled,
          style
        ]}
        onPress={onPress}
        {...rest}
      >
        <Icon color={iconButtonColor(variant)} name={name} size="md" />
      </Pressable>
    );
  }
);

IconButton.displayName = 'IconButton';

export default memo(IconButton);
