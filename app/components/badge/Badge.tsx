import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { Text } from '../text';
import { badgeStyles } from './BadgeStyles';
import { type BadgeProps } from './BadgeTypes';

/**
 * A small count/dot indicator. Wrap it in a positioned container to overlay a host.
 * @param {BadgeProps} props - the props for the Badge component.
 * @returns {React.ReactElement} A React Element.
 */
const Badge = ({ count, dot = false, color = 'error', max = 99, style }: BadgeProps): React.ReactElement => {
  const { styles, theme } = useTheme(badgeStyles);
  const backgroundColor = Colors[theme]?.[color];

  if (dot || count === undefined) {
    return (
      <View
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={[styles.dot, { backgroundColor }, style]}
      />
    );
  }

  const display = count > max ? `${max}+` : `${count}`;

  return (
    <View
      accessibilityLabel={`${count}`}
      accessibilityRole="text"
      style={[styles.count, { backgroundColor }, style]}
    >
      <Text color="textOnPrimary" variant="label">
        {display}
      </Text>
    </View>
  );
};

export default memo(Badge);
