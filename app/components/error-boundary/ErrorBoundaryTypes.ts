import { type ReactNode } from 'react';

/**
 * Props for the ErrorBoundary.
 * @property {ReactNode} children - the subtree to protect.
 * @property {() => void} [onReset] - called when the user retries (e.g. re-fetch).
 */
export interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

/**
 * Internal state for the ErrorBoundary.
 * @property {Error | null} error - the caught error, or null when healthy.
 */
export interface ErrorBoundaryState {
  error: Error | null;
}
