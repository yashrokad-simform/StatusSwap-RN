import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Button } from '../button';
import { Modal } from '../modal';
import { Text } from '../text';
import { confirmationDialogStyles } from './ConfirmationDialogStyles';
import { type ConfirmationDialogProps } from './ConfirmationDialogTypes';

/**
 * A confirm/cancel dialog for destructive or important actions. Composes Modal.
 * @param {ConfirmationDialogProps} props - the props for the ConfirmationDialog component.
 * @returns {React.ReactElement} A React Element.
 */
const ConfirmationDialog = ({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel
}: ConfirmationDialogProps): React.ReactElement => {
  const { styles } = useTheme(confirmationDialogStyles);

  return (
    <Modal visible={visible} onDismiss={onCancel}>
      <Text accessibilityRole="header" variant="h4">
        {title}
      </Text>
      {message ? (
        <Text color="textSecondary" variant="bodyMedium">
          {message}
        </Text>
      ) : null}
      <View style={styles.actions}>
        <Button title={cancelLabel} variant="ghost" onPress={onCancel} />
        <Button
          style={destructive ? styles.destructive : undefined}
          title={confirmLabel}
          variant="primary"
          onPress={onConfirm}
        />
      </View>
    </Modal>
  );
};

export default memo(ConfirmationDialog);
