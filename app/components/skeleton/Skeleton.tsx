import React, { memo, useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, Radius, scale } from '../../theme';
import { type SkeletonProps } from './SkeletonTypes';

/**
 * An animated shimmer placeholder shown while content loads.
 * @param {SkeletonProps} props - the props for the Skeleton component.
 * @returns {React.ReactElement} A React Element.
 */
const Skeleton = ({ variant = 'block', width = '100%', height, radius, style }: SkeletonProps): React.ReactElement => {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { duration: 700, easing: Easing.inOut(Easing.ease), toValue: 1, useNativeDriver: true }),
        Animated.timing(opacity, { duration: 700, easing: Easing.inOut(Easing.ease), toValue: 0.5, useNativeDriver: true })
      ])
    );
    loop.start();

    return () => loop.stop();
  }, [opacity]);

  const resolvedHeight = height ?? (variant === 'text' ? scale(14) : variant === 'circle' ? scale(48) : scale(80));
  const resolvedWidth = variant === 'circle' ? resolvedHeight : width;
  const resolvedRadius = radius ?? (variant === 'circle' ? Radius.pill : variant === 'text' ? Radius.xs : Radius.md);

  return (
    <Animated.View
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
      style={[
        {
          backgroundColor: Colors[theme]?.surface,
          borderRadius: resolvedRadius,
          height: resolvedHeight,
          opacity,
          width: resolvedWidth
        },
        style
      ]}
    />
  );
};

export default memo(Skeleton);
