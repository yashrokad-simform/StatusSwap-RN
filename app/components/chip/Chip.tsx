import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { useTheme } from '../../hooks';
import { HitSlop, type ColorToken } from '../../theme';
import { Icon } from '../icon';
import { Text } from '../text';
import { chipStyles } from './ChipStyles';
import { type ChipProps } from './ChipTypes';

/**
 * A compact pill for filters, status, and assistive actions.
 * @param {ChipProps} props - the props for the Chip component.
 * @returns {React.ReactElement} A React Element.
 */
const Chip = ({
  label,
  variant = 'assist',
  selected = false,
  color = 'textSecondary',
  leftIcon,
  disabled = false,
  onPress,
  onRemove,
  style
}: ChipProps): React.ReactElement => {
  const { styles } = useTheme(chipStyles);

  const isStatus = variant === 'status';
  const contentColor: ColorToken = selected ? 'textOnPrimary' : isStatus ? color : 'textPrimary';
  const isInteractive = Boolean(onPress);

  return (
    <Pressable
      accessibilityRole={isInteractive ? 'button' : undefined}
      accessibilityState={{ disabled, selected }}
      disabled={!isInteractive || disabled}
      hitSlop={isInteractive ? HitSlop : undefined}
      style={({ pressed }) => [
        styles.base,
        selected && styles.selected,
        pressed && isInteractive && styles.pressed,
        disabled && styles.disabled,
        style
      ]}
      onPress={onPress}
    >
      {leftIcon ? <Icon color={contentColor} name={leftIcon} size="sm" /> : null}
      <Text color={contentColor} variant="label">
        {label}
      </Text>
      {onRemove ? (
        <Pressable
          accessibilityLabel={`Remove ${label}`}
          accessibilityRole="button"
          hitSlop={HitSlop}
          onPress={onRemove}
        >
          <Icon color={contentColor} name="x" size="xs" />
        </Pressable>
      ) : null}
    </Pressable>
  );
};

export default memo(Chip);
