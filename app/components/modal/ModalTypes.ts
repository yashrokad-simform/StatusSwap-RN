import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

/**
 * Props for the Modal component (centered dialog surface).
 * @property {boolean} visible - whether the modal is shown.
 * @property {() => void} [onDismiss] - called on backdrop tap or hardware back.
 * @property {boolean} [dismissOnBackdrop] - tap-outside dismisses (default true).
 * @property {ReactNode} children - modal content.
 */
export interface ModalProps {
  visible: boolean;
  onDismiss?: () => void;
  dismissOnBackdrop?: boolean;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}
