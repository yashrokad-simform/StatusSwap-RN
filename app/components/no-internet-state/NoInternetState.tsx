import React, { memo } from 'react';
import { Button } from '../button';
import { EmptyState } from '../empty-state';
import { type NoInternetStateProps } from './NoInternetStateTypes';

/**
 * An offline state with an optional retry action. Composes EmptyState.
 * @param {NoInternetStateProps} props - the props for the NoInternetState component.
 * @returns {React.ReactElement} A React Element.
 */
const NoInternetState = ({
  title = 'No connection',
  message = "You're offline. Check your connection and try again.",
  onRetry,
  retryLabel = 'Retry'
}: NoInternetStateProps): React.ReactElement => (
  <EmptyState
    action={onRetry ? <Button title={retryLabel} variant="secondary" onPress={onRetry} /> : undefined}
    description={message}
    icon="wifi-off"
    title={title}
  />
);

export default memo(NoInternetState);
