import React, { memo } from 'react';
import { Modal as RNModal, Pressable, View } from 'react-native';
import { useTheme } from '../../hooks';
import { modalStyles } from './ModalStyles';
import { type ModalProps } from './ModalTypes';

/**
 * A centered modal surface with a scrim backdrop. Base for dialogs.
 * @param {ModalProps} props - the props for the Modal component.
 * @returns {React.ReactElement} A React Element.
 */
const Modal = ({
  visible,
  onDismiss,
  dismissOnBackdrop = true,
  children,
  contentStyle
}: ModalProps): React.ReactElement => {
  const { styles } = useTheme(modalStyles);

  return (
    <RNModal
      statusBarTranslucent
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onDismiss}
    >
      <Pressable
        accessibilityLabel="Close"
        style={styles.backdrop}
        onPress={dismissOnBackdrop ? onDismiss : undefined}
      >
        <View
          accessibilityViewIsModal
          style={[styles.content, contentStyle]}
          onStartShouldSetResponder={() => true}
        >
          {children}
        </View>
      </Pressable>
    </RNModal>
  );
};

export default memo(Modal);
