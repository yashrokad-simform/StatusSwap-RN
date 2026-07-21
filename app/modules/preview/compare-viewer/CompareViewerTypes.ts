/**
 * Props for the CompareViewer.
 * @property {number} wipe - wipe position (0–100).
 * @property {(value: number) => void} onWipe - wipe change handler.
 */
export interface CompareViewerProps {
  wipe: number;
  onWipe: (value: number) => void;
}
