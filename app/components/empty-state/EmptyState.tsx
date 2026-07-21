import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Text } from '../text';
import { emptyStateStyles } from './EmptyStateStyles';
import { type EmptyStateProps } from './EmptyStateTypes';

/**
 * A centered empty/zero-data state with an icon, message, and optional CTA.
 * Base for ErrorState, NoInternetState, and PermissionState.
 * @param {EmptyStateProps} props - the props for the EmptyState component.
 * @returns {React.ReactElement} A React Element.
 */
const EmptyState = ({
  icon = 'inbox',
  title,
  description,
  action,
  style
}: EmptyStateProps): React.ReactElement => {
  const { styles } = useTheme(emptyStateStyles);

  return (
    <View accessibilityRole="summary" style={[styles.base, style]}>
      {icon ? (
        <View style={styles.iconWrap}>
          <Icon color="iconSecondary" name={icon} size="xl" />
        </View>
      ) : null}
      <View style={styles.textGroup}>
        <Text style={styles.title} variant="h4">
          {title}
        </Text>
        {description ? (
          <Text color="textSecondary" style={styles.description} variant="bodySmall">
            {description}
          </Text>
        ) : null}
      </View>
      {action}
    </View>
  );
};

export default memo(EmptyState);
