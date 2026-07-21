import React, { memo, useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { useTheme } from '../../hooks';
import { Layout, type ColorToken } from '../../theme';
import { Button } from '../button';
import { Icon, type IconName } from '../icon';
import { Text } from '../text';
import { toastStyles } from './ToastStyles';
import { type ToastProps, type ToastType } from './ToastTypes';

const TYPE_ICON: Record<ToastType, IconName> = {
  error: 'alert-circle',
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle'
};

const TYPE_COLOR: Record<ToastType, ColorToken> = {
  error: 'error',
  info: 'accent',
  success: 'success',
  warning: 'warning'
};

/**
 * A controlled toast/snackbar with type-based accent, optional action, and
 * auto-dismiss. Render it once near the root and drive it with `visible`.
 * onDismiss is read from a ref so passing an inline handler cannot restart the
 * auto-dismiss timer on every parent render.
 * @param {ToastProps} props - the props for the Toast component.
 * @returns {React.ReactElement | null} A React Element or null when hidden.
 */
const Toast = ({
  visible,
  message,
  type = 'info',
  actionLabel,
  onAction,
  onDismiss,
  duration = 3000,
  position = 'bottom',
  style
}: ToastProps): React.ReactElement | null => {
  const { styles } = useTheme(toastStyles);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(position === 'bottom' ? 24 : -24)).current;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!visible) {
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, { duration: 200, toValue: 1, useNativeDriver: true }),
      Animated.timing(translateY, { duration: 200, toValue: 0, useNativeDriver: true })
    ]).start();

    if (duration <= 0) {
      return;
    }

    const timer = setTimeout(() => onDismissRef.current?.(), duration);

    return () => clearTimeout(timer);
  }, [duration, opacity, translateY, visible]);

  if (!visible) {
    return null;
  }

  const anchor = position === 'bottom' ? { bottom: Layout.safeAreaBottom } : { top: Layout.safeAreaTop };

  return (
    <Animated.View
      accessibilityLiveRegion={type === 'error' ? 'assertive' : 'polite'}
      pointerEvents="box-none"
      style={[styles.container, anchor, { opacity, transform: [{ translateY }] }, style]}
    >
      <Animated.View style={styles.card}>
        <Icon color={TYPE_COLOR[type]} name={TYPE_ICON[type]} size="sm" />
        <Text numberOfLines={2} style={styles.message} variant="bodySmall">
          {message}
        </Text>
        {actionLabel ? <Button size="small" title={actionLabel} variant="text" onPress={onAction} /> : null}
      </Animated.View>
    </Animated.View>
  );
};

export default memo(Toast);
