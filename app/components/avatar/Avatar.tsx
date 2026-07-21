import React, { memo, forwardRef, useMemo } from 'react';
import { Image, View } from 'react-native';
import { useTheme } from '../../hooks';
import { ComponentDefaults } from '../../theme';
import { Icon } from '../icon';
import { Text } from '../text';
import { avatarStyles } from './AvatarStyles';
import { type AvatarProps } from './AvatarTypes';

/**
 * Derives up-to-two-letter initials from a display name.
 * @param {string} name - the display name.
 * @returns {string} the uppercased initials.
 */
const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();

/**
 * A circular avatar that falls back from image to initials to icon.
 * @param {AvatarProps} props - the props for the Avatar component.
 * @returns {React.ReactElement} A React Element.
 */
const Avatar = forwardRef<View, AvatarProps>(
  ({ source, name, icon = 'user', size = 'md', style }, ref) => {
    const { styles } = useTheme(avatarStyles);
    const dimension = typeof size === 'number' ? size : ComponentDefaults.avatar[size];
    const initials = useMemo(() => (name ? getInitials(name) : ''), [name]);

    return (
      <View
        ref={ref}
        accessibilityLabel={name}
        accessibilityRole="image"
        style={[styles.base, { height: dimension, width: dimension }, style]}
      >
        {source ? (
          <Image resizeMode="cover" source={source} style={styles.image} />
        ) : initials ? (
          <Text variant="subtitle">{initials}</Text>
        ) : (
          <Icon color="iconSecondary" name={icon} size="md" />
        )}
      </View>
    );
  }
);

Avatar.displayName = 'Avatar';

export default memo(Avatar);
