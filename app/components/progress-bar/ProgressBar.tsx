import React, { memo, useEffect, useRef, useState } from 'react';
import { Animated, Easing, View, type LayoutChangeEvent } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, ComponentDefaults } from '../../theme';
import { progressBarStyles } from './ProgressBarStyles';
import { type ProgressBarProps } from './ProgressBarTypes';

/**
 * A linear progress indicator supporting determinate and indeterminate modes.
 * @param {ProgressBarProps} props - the props for the ProgressBar component.
 * @returns {React.ReactElement} A React Element.
 */
const ProgressBar = ({
  value = 0,
  indeterminate = false,
  color = 'primary',
  trackColor = 'border',
  height,
  style
}: ProgressBarProps): React.ReactElement => {
  const { theme } = useTheme();
  const [trackWidth, setTrackWidth] = useState<number>(0);
  const animation = useRef(new Animated.Value(0)).current;

  const clamped = Math.max(0, Math.min(1, value));
  const barHeight = height ?? ComponentDefaults.progress.barHeight;
  const indicatorWidth = trackWidth * 0.4;

  useEffect(() => {
    if (!indeterminate || trackWidth === 0) {
      return;
    }

    const loop = Animated.loop(
      Animated.timing(animation, {
        duration: 1200,
        easing: Easing.inOut(Easing.ease),
        toValue: 1,
        useNativeDriver: true
      })
    );
    loop.start();

    return () => loop.stop();
  }, [animation, indeterminate, trackWidth]);

  const handleLayout = (event: LayoutChangeEvent): void => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [-indicatorWidth, trackWidth]
  });

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={indeterminate ? undefined : { max: 100, min: 0, now: Math.round(clamped * 100) }}
      style={[progressBarStyles.track, { backgroundColor: Colors[theme]?.[trackColor], height: barHeight }, style]}
      onLayout={handleLayout}
    >
      {indeterminate ? (
        <Animated.View
          style={[
            progressBarStyles.fill,
            { backgroundColor: Colors[theme]?.[color], transform: [{ translateX }], width: indicatorWidth }
          ]}
        />
      ) : (
        <View style={[progressBarStyles.fill, { backgroundColor: Colors[theme]?.[color], width: `${clamped * 100}%` }]} />
      )}
    </View>
  );
};

export default memo(ProgressBar);
