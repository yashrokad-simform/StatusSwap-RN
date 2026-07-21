import { type StyleProp, type ViewStyle } from 'react-native';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

export type ToastPosition = 'top' | 'bottom';

/**
 * Props for the Toast component (controlled). Set an actionLabel for a
 * snackbar-style action.
 * @property {boolean} visible - whether the toast is shown.
 * @property {string} message - toast message.
 * @property {ToastType} [type] - semantic type (default 'info').
 * @property {string} [actionLabel] - optional action label.
 * @property {() => void} [onAction] - action press handler.
 * @property {() => void} [onDismiss] - called on auto-dismiss or action.
 * @property {number} [duration] - auto-dismiss ms; 0 disables (default 3000).
 * @property {ToastPosition} [position] - anchor (default 'bottom').
 */
export interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  duration?: number;
  position?: ToastPosition;
  style?: StyleProp<ViewStyle>;
}
