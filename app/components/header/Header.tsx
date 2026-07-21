import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { IconButton } from '../icon-button';
import { Text } from '../text';
import { headerStyles } from './HeaderStyles';
import { type HeaderProps } from './HeaderTypes';

/**
 * A screen top bar with optional back affordance, title/subtitle, and right actions.
 * Supersedes CustomHeader with a design-system-aligned API.
 * @param {HeaderProps} props - the props for the Header component.
 * @returns {React.ReactElement} A React Element.
 */
const Header = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  leading,
  rightActions,
  variant = 'default',
  style
}: HeaderProps): React.ReactElement => {
  const { styles } = useTheme(headerStyles);
  const titleVariant = variant === 'large' ? 'h2' : 'h4';

  return (
    <View
      style={[
        styles.base,
        variant === 'large' && styles.large,
        variant === 'transparent' && styles.transparent,
        style
      ]}
    >
      {showBack ? (
        <IconButton
          accessibilityLabel="Go back"
          name="chevron-left"
          size="medium"
          variant="ghost"
          onPress={onBack}
        />
      ) : (
        leading
      )}
      <View style={styles.content}>
        {title ? (
          <Text accessibilityRole="header" numberOfLines={1} variant={titleVariant}>
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text color="textSecondary" numberOfLines={1} variant="bodySmall">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightActions ? <View style={styles.rightActions}>{rightActions}</View> : null}
    </View>
  );
};

export default memo(Header);
