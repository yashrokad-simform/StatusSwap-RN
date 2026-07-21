import React, { memo, useEffect, useRef } from 'react';
import { Animated, Modal as RNModal, Pressable } from 'react-native';
import { useTheme } from '../../hooks';
import { bottomSheetStyles } from './BottomSheetStyles';
import { type BottomSheetProps } from './BottomSheetTypes';

const SLIDE_OFFSET = 64;

/**
 * A bottom-anchored sheet for quick actions, pickers, and permission prompts.
 * In-house implementation (RN Modal + Animated slide-in). For draggable snap
 * points and gesture dismissal, swap for @gorhom/bottom-sheet.
 * @param {BottomSheetProps} props - the props for the BottomSheet component.
 * @returns {React.ReactElement} A React Element.
 */
const BottomSheet = ({
  visible,
  onDismiss,
  children,
  showHandle = true,
  contentStyle
}: BottomSheetProps): React.ReactElement => {
  const { styles } = useTheme(bottomSheetStyles);
  const translateY = useRef(new Animated.Value(SLIDE_OFFSET)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) {
      translateY.setValue(SLIDE_OFFSET);
      opacity.setValue(0);

      return;
    }

    Animated.parallel([
      Animated.timing(opacity, { duration: 200, toValue: 1, useNativeDriver: true }),
      Animated.spring(translateY, { damping: 18, stiffness: 180, toValue: 0, useNativeDriver: true })
    ]).start();
  }, [opacity, translateY, visible]);

  return (
    <RNModal statusBarTranslucent transparent animationType="fade" visible={visible} onRequestClose={onDismiss}>
      <Pressable accessibilityLabel="Close" style={styles.backdrop} onPress={onDismiss}>
        <Animated.View
          accessibilityViewIsModal
          style={[styles.sheet, { opacity, transform: [{ translateY }] }, contentStyle]}
          onStartShouldSetResponder={() => true}
        >
          {showHandle ? <Animated.View style={styles.handle} /> : null}
          {children}
        </Animated.View>
      </Pressable>
    </RNModal>
  );
};

export default memo(BottomSheet);
