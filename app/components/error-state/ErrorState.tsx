import React, { memo } from 'react';
import { Button } from '../button';
import { EmptyState } from '../empty-state';
import { type ErrorStateProps } from './ErrorStateTypes';

/**
 * A full-state error view with an optional retry action. Composes EmptyState.
 * @param {ErrorStateProps} props - the props for the ErrorState component.
 * @returns {React.ReactElement} A React Element.
 */
const ErrorState = ({
  title = 'Something went wrong',
  message = 'We hit an issue loading this. Please try again.',
  onRetry,
  retryLabel = 'Try again'
}: ErrorStateProps): React.ReactElement => (
  <EmptyState
    action={onRetry ? <Button title={retryLabel} variant="secondary" onPress={onRetry} /> : undefined}
    description={message}
    icon="alert-triangle"
    title={title}
  />
);

export default memo(ErrorState);
