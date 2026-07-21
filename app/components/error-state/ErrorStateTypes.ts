/**
 * Props for the ErrorState component.
 * @property {string} [title] - error headline (default 'Something went wrong').
 * @property {string} [message] - supporting copy.
 * @property {() => void} [onRetry] - shows a retry button when provided.
 * @property {string} [retryLabel] - retry button label (default 'Try again').
 */
export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}
