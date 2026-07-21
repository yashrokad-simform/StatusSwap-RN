import React, { memo, useState } from 'react';
import { View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import { Icon, Text } from '../../../components';
import { useTheme } from '../../../hooks';
import { compareViewerStyles } from './CompareViewerStyles';
import { type CompareViewerProps } from './CompareViewerTypes';

/**
 * A draggable before/after comparison. Drag anywhere to move the wipe. Media is
 * represented by placeholders (real player + source media wire in later).
 * @param {CompareViewerProps} props - the props for the CompareViewer.
 * @returns {React.ReactElement} A React Element.
 */
const CompareViewer = ({ wipe, onWipe }: CompareViewerProps): React.ReactElement => {
  const { styles } = useTheme(compareViewerStyles);
  const [width, setWidth] = useState<number>(0);

  const setFromX = (x: number): void => {
    if (!width) {
      return;
    }
    onWipe(Math.max(0, Math.min(100, Math.round((x / width) * 100))));
  };

  const handleLayout = (event: LayoutChangeEvent): void => setWidth(event.nativeEvent.layout.width);
  const handleTouch = (event: GestureResponderEvent): void => setFromX(event.nativeEvent.locationX);

  return (
    <View
      style={styles.wrap}
      onLayout={handleLayout}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleTouch}
      onResponderMove={handleTouch}
      onStartShouldSetResponder={() => true}
    >
      <View style={[styles.pane, styles.paneProc]}>
        <View style={styles.face}>
          <Icon color="textPrimary" name="user" size="lg" />
        </View>
        <View style={[styles.tag, styles.tagProc]}>
          <Text color="textOnPrimary" variant="label">
            PROCESSED
          </Text>
        </View>
      </View>
      <View pointerEvents="none" style={[styles.pane, styles.paneOrig, { width: `${wipe}%` }]}>
        <View style={[styles.inner, { width }]}>
          <View style={styles.face}>
            <Icon color="textPrimary" name="user" size="lg" />
          </View>
          <View style={styles.tag}>
            <Text color="textPrimary" variant="label">
              ORIGINAL
            </Text>
          </View>
        </View>
      </View>
      <View pointerEvents="none" style={[styles.handle, { left: `${wipe}%` }]} />
      <View pointerEvents="none" style={[styles.knob, { left: `${wipe}%` }]}>
        <Icon color="background" name="move" size="sm" />
      </View>
    </View>
  );
};

export default memo(CompareViewer);
