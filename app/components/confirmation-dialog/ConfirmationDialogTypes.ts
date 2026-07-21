/**
 * Props for the ConfirmationDialog component.
 * @property {boolean} visible - whether the dialog is shown.
 * @property {string} title - dialog title.
 * @property {string} [message] - supporting message.
 * @property {string} [confirmLabel] - confirm button label (default 'Confirm').
 * @property {string} [cancelLabel] - cancel button label (default 'Cancel').
 * @property {boolean} [destructive] - styles the confirm action as destructive.
 * @property {() => void} onConfirm - confirm handler.
 * @property {() => void} onCancel - cancel/dismiss handler.
 */
export interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}
