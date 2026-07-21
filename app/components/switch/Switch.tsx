import React, { memo, useEffect, useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, HitSlop, scale } from '../../theme';
import { switchStyles } from './SwitchStyles';
import { type SwitchProps } from './SwitchTypes';

/**
 * A themed on/off switch with an animated thumb.
 * @param {SwitchProps} props - the props for the Switch component.
 * @returns {React.ReactElement} A React Element.
 */
const Switch = ({
  value,
  onValueChange,
  disabled = false,
  accessibilityLabel,
  style
}: SwitchProps): React.ReactElement => {
  const { styles, theme } = useTheme(switchStyles);
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, { duration: 160, toValue: value ? 1 : 0, useNativeDriver: true }).start();
  }, [anim, value]);

  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, scale(22)] });

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      hitSlop={HitSlop}
      style={[
        styles.track,
        {
          backgroundColor: value ? Colors[theme]?.accent : Colors[theme]?.surface,
          borderColor: value ? Colors[theme]?.accent : Colors[theme]?.border
        },
        disabled && styles.disabled,
        style
      ]}
      onPress={() => onValueChange(!value)}
    >
      <Animated.View style={[styles.thumb, { transform: [{ translateX }] }]} />
    </Pressable>
  );
};

export default memo(Switch);
