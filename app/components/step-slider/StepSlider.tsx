import React, { memo, useRef } from 'react';
import { View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { stepSliderStyles } from './StepSliderStyles';
import { type StepSliderProps } from './StepSliderTypes';

/**
 * A discrete slider (e.g. 1–6) with visible tick marks and a large draggable
 * thumb. Tap or drag anywhere on the track to snap to the nearest step.
 * @param {StepSliderProps} props - the props for the StepSlider component.
 * @returns {React.ReactElement} A React Element.
 */
const StepSlider = ({
  value,
  onChange,
  min = 1,
  max = 6,
  color = 'primary',
  accessibilityLabel,
  style
}: StepSliderProps): React.ReactElement => {
  const { styles, theme } = useTheme(stepSliderStyles);
  const widthRef = useRef<number>(0);

  const steps = max - min + 1;
  const ratio = (value - min) / (max - min);
  const fillColor = Colors[theme]?.[color];

  const setFromX = (x: number): void => {
    const width = widthRef.current;
    if (!width) {
      return;
    }
    const clamped = Math.max(0, Math.min(1, x / width));
    const next = Math.round(clamped * (max - min)) + min;
    if (next !== value) {
      onChange(next);
    }
  };

  const handleLayout = (event: LayoutChangeEvent): void => {
    widthRef.current = event.nativeEvent.layout.width;
  };

  const handleTouch = (event: GestureResponderEvent): void => setFromX(event.nativeEvent.locationX);

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="adjustable"
      accessibilityValue={{ max, min, now: value }}
      style={[styles.wrap, style]}
      onLayout={handleLayout}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleTouch}
      onResponderMove={handleTouch}
      onStartShouldSetResponder={() => true}
    >
      <View style={styles.track} />
      <View style={[styles.fill, { backgroundColor: fillColor, width: `${ratio * 100}%` }]} />
      <View pointerEvents="none" style={styles.ticks}>
        {Array.from({ length: steps }).map((_tick, index) => (
          <View
            key={index}
            style={[styles.tick, { backgroundColor: index <= value - min ? fillColor : Colors[theme]?.divider }]}
          />
        ))}
      </View>
      <View pointerEvents="none" style={[styles.thumb, { borderColor: fillColor, left: `${ratio * 100}%` }]} />
    </View>
  );
};

export default memo(StepSlider);
