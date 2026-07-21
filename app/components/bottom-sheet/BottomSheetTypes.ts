import { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

/**
 * Props for the BottomSheet component (in-house; RN Modal + Animated).
 * @property {boolean} visible - whether the sheet is shown.
 * @property {() => void} onDismiss - backdrop/back dismiss handler.
 * @property {ReactNode} children - sheet content.
 * @property {boolean} [showHandle] - shows the grab handle (default true).
 */
export interface BottomSheetProps {
  visible: boolean;
  onDismiss: () => void;
  children: ReactNode;
  showHandle?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}
