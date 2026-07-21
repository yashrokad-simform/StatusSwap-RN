import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Text } from '../text';
import { dividerStyles } from './DividerStyles';
import { type DividerProps } from './DividerTypes';

/**
 * A hairline separator. Supports horizontal, vertical, inset, and labelled forms.
 * @param {DividerProps} props - the props for the Divider component.
 * @returns {React.ReactElement} A React Element.
 */
const Divider = ({ vertical = false, inset, label, style }: DividerProps): React.ReactElement => {
  const { styles } = useTheme(dividerStyles);

  if (label) {
    return (
      <View accessibilityRole="none" style={[styles.labelRow, style]}>
        <View style={styles.line} />
        <Text color="textSecondary" variant="label">
          {label}
        </Text>
        <View style={styles.line} />
      </View>
    );
  }

  if (vertical) {
    return <View accessibilityRole="none" style={[styles.vertical, style]} />;
  }

  const insetStyle = inset === undefined ? undefined : { marginHorizontal: inset };

  return <View accessibilityRole="none" style={[styles.horizontal, insetStyle, style]} />;
};

export default memo(Divider);
