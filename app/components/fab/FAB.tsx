import React, { memo, forwardRef } from 'react';
import { Pressable, type View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Text } from '../text';
import { fabStyles } from './FABStyles';
import { type FABProps } from './FABTypes';

/**
 * A floating action button with the brand magenta glow. Positioning (bottom-right,
 * centered, etc.) is left to the consumer via the `style` prop.
 * @param {FABProps} props - the props for the FAB component.
 * @returns {React.ReactElement} A React Element.
 */
const FAB = forwardRef<View, FABProps>(
  ({ name, accessibilityLabel, label, size = 'regular', disabled = false, onPress, style, ...rest }, ref) => {
    const { styles } = useTheme(fabStyles);
    const isExtended = Boolean(label);

    return (
      <Pressable
        ref={ref}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        style={({ pressed }) => [
          styles.base,
          styles[size],
          isExtended && styles.extended,
          pressed && styles.pressed,
          disabled && styles.disabled,
          style
        ]}
        onPress={onPress}
        {...rest}
      >
        <Icon color="textOnPrimary" name={name} size="md" />
        {isExtended ? (
          <Text color="textOnPrimary" variant="button">
            {label}
          </Text>
        ) : null}
      </Pressable>
    );
  }
);

FAB.displayName = 'FAB';

export default memo(FAB);
