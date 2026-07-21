import React, { memo, forwardRef } from 'react';
import { Pressable, type View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { Spinner } from '../spinner';
import { Text } from '../text';
import {
  buttonBaseStyles,
  buttonSizeStyles,
  buttonTextColor,
  buttonVariantStyles
} from './ButtonStyles';
import { type ButtonProps } from './ButtonTypes';

/**
 * The primary action Button. Supports primary/secondary/outline/ghost/text
 * variants, three sizes, loading/disabled states, and optional side icons.
 * @param {ButtonProps} props - the props for the Button component.
 * @returns {React.ReactElement} A React Element.
 */
const Button = forwardRef<View, ButtonProps>(
  (
    {
      title,
      variant = 'primary',
      size = 'medium',
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      onPress,
      style,
      ...rest
    },
    ref
  ) => {
    const { styles: variants, theme } = useTheme(buttonVariantStyles);

    const colorToken = buttonTextColor(variant);
    const isDisabled = disabled || loading;

    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        accessibilityState={{ busy: loading, disabled: isDisabled }}
        disabled={isDisabled}
        style={({ pressed }) => [
          buttonBaseStyles.base,
          variant !== 'text' && buttonSizeStyles[size],
          variants[variant],
          fullWidth && buttonBaseStyles.fullWidth,
          pressed && buttonBaseStyles.pressed,
          isDisabled && buttonBaseStyles.disabled,
          style
        ]}
        onPress={onPress}
        {...rest}
      >
        {loading ? (
          <Spinner color={Colors[theme]?.[colorToken]} />
        ) : (
          <>
            {leftIcon}
            <Text color={colorToken} variant="button">
              {title}
            </Text>
            {rightIcon}
          </>
        )}
      </Pressable>
    );
  }
);

Button.displayName = 'Button';

export default memo(Button);
