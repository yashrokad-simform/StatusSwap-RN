import React, { memo, forwardRef } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Text } from '../text';
import { listItemStyles } from './ListItemStyles';
import { type ListItemProps } from './ListItemTypes';

/**
 * A flexible list row with optional leading/trailing slots and chevron.
 * Renders as a Pressable when `onPress` is supplied, otherwise a plain View.
 * @param {ListItemProps} props - the props for the ListItem component.
 * @returns {React.ReactElement} A React Element.
 */
const ListItem = forwardRef<View, ListItemProps>(
  ({ title, subtitle, leading, trailing, chevron = false, selected = false, disabled = false, onPress, style }, ref) => {
    const { styles } = useTheme(listItemStyles);

    const body = (
      <>
        {leading}
        <View style={styles.content}>
          <Text numberOfLines={1} variant="title">
            {title}
          </Text>
          {subtitle ? (
            <Text color="textSecondary" numberOfLines={1} variant="bodySmall">
              {subtitle}
            </Text>
          ) : null}
        </View>
        {trailing}
        {chevron ? <Icon color="iconSecondary" name="chevron-right" size="sm" /> : null}
      </>
    );

    if (onPress) {
      return (
        <Pressable
          ref={ref}
          accessibilityRole="button"
          accessibilityState={{ disabled, selected }}
          disabled={disabled}
          style={({ pressed }) => [
            styles.base,
            selected && styles.selected,
            pressed && styles.pressed,
            disabled && styles.disabled,
            style
          ]}
          onPress={onPress}
        >
          {body}
        </Pressable>
      );
    }

    return (
      <View ref={ref} style={[styles.base, selected && styles.selected, style]}>
        {body}
      </View>
    );
  }
);

ListItem.displayName = 'ListItem';

export default memo(ListItem);
