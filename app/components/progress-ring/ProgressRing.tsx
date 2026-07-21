import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, ComponentDefaults } from '../../theme';
import { progressRingStyles } from './ProgressRingStyles';
import { type ProgressRingProps } from './ProgressRingTypes';

/**
 * A circular progress ring built from clipped, rotated half-disks (no SVG
 * dependency). For pixel-perfect strokes/round caps, swap the internals for
 * react-native-svg. Fills clockwise; the value is clamped to 0..1.
 * @param {ProgressRingProps} props - the props for the ProgressRing component.
 * @returns {React.ReactElement} A React Element.
 */
const ProgressRing = ({
  value = 0,
  size,
  stroke,
  color = 'primary',
  trackColor = 'border',
  holeColor = 'background',
  children,
  style
}: ProgressRingProps): React.ReactElement => {
  const { theme } = useTheme();

  const diameter = size ?? ComponentDefaults.progress.ringSize;
  const thickness = stroke ?? ComponentDefaults.progress.ringStroke;
  const half = diameter / 2;
  const holeSize = diameter - thickness * 2;

  const clamped = Math.max(0, Math.min(1, value));
  const degrees = clamped * 360;
  const rightDegrees = Math.min(degrees, 180);
  const leftDegrees = degrees > 180 ? degrees - 180 : 0;

  const fill = Colors[theme]?.[color];
  const track = Colors[theme]?.[trackColor];
  const hole = Colors[theme]?.[holeColor];

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ max: 100, min: 0, now: Math.round(clamped * 100) }}
      style={[progressRingStyles.center, { height: diameter, width: diameter }, style]}
    >
      <View
        style={[progressRingStyles.pinTopLeft, { backgroundColor: track, borderRadius: half, height: diameter, width: diameter }]}
      />

      <View style={[progressRingStyles.clip, { height: diameter, left: half, width: half }]}>
        <View
          style={[
            progressRingStyles.pinTop,
            { height: diameter, left: -half, transform: [{ rotate: `${rightDegrees}deg` }], width: diameter }
          ]}
        >
          <View
            style={[
              progressRingStyles.pinTopLeft,
              { backgroundColor: fill, borderBottomLeftRadius: half, borderTopLeftRadius: half, height: diameter, width: half }
            ]}
          />
        </View>
      </View>

      <View style={[progressRingStyles.clip, { height: diameter, width: half }]}>
        <View
          style={[
            progressRingStyles.pinTopLeft,
            { height: diameter, transform: [{ rotate: `${leftDegrees}deg` }], width: diameter }
          ]}
        >
          <View
            style={[
              progressRingStyles.pinTop,
              { backgroundColor: fill, borderBottomRightRadius: half, borderTopRightRadius: half, height: diameter, left: half, width: half }
            ]}
          />
        </View>
      </View>

      <View
        style={[progressRingStyles.center, { backgroundColor: hole, borderRadius: holeSize / 2, height: holeSize, width: holeSize }]}
      >
        {children}
      </View>
    </View>
  );
};

export default memo(ProgressRing);
