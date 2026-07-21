import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Text } from '../text';
import { segmentedControlStyles } from './SegmentedControlStyles';
import { type SegmentedControlProps, type SegmentOption } from './SegmentedControlTypes';

/**
 * A pill segmented control for 2–3 mutually exclusive options (e.g. a toggle).
 * @param {SegmentedControlProps} props - the props for the SegmentedControl component.
 * @returns {React.ReactElement} A React Element.
 */
const SegmentedControl = ({ options, value, onChange, style }: SegmentedControlProps): React.ReactElement => {
  const { styles } = useTheme(segmentedControlStyles);

  return (
    <View style={[styles.container, style]}>
      {options.map((option: SegmentOption) => {
        const active = option.value === value;

        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.segment, active && styles.active]}
            onPress={() => onChange(option.value)}
          >
            <Text color={active ? 'textOnPrimary' : 'textSecondary'} variant="button">
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default memo(SegmentedControl);
