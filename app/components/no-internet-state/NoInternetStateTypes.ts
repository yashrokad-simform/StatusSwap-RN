/**
 * Props for the NoInternetState component.
 * @property {string} [title] - headline (default 'No connection').
 * @property {string} [message] - supporting copy.
 * @property {() => void} [onRetry] - shows a retry button when provided.
 * @property {string} [retryLabel] - retry button label (default 'Retry').
 */
export interface NoInternetStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}
