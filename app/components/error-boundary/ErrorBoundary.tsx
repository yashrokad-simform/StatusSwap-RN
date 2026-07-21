import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ErrorState } from '../error-state';
import { type ErrorBoundaryProps, type ErrorBoundaryState } from './ErrorBoundaryTypes';

const isDev = typeof __DEV__ !== 'undefined' && __DEV__;

const styles = StyleSheet.create({
  fill: {
    flex: 1,
    justifyContent: 'center'
  }
});

/**
 * Catches render/lifecycle errors in its subtree and shows a recoverable
 * ErrorState instead of letting the error unmount the entire React tree (which
 * presents to the user as the screen going blank). The error is logged to the
 * console (and can be forwarded to a crash reporter); in development the message
 * is shown on screen so the root cause is visible.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught:', error, info.componentStack);
    // TODO(observability): forward to your reporter, e.g. Sentry.captureException(error).
  }

  handleReset = (): void => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render(): ReactNode {
    const { error } = this.state;
    const { children } = this.props;

    if (error) {
      return (
        <View style={styles.fill}>
          <ErrorState message={isDev ? error.message : undefined} retryLabel="Try again" onRetry={this.handleReset} />
        </View>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
