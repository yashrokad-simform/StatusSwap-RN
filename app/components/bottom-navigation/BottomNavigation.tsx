import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Badge } from '../badge';
import { Icon } from '../icon';
import { Text } from '../text';
import { bottomNavigationStyles } from './BottomNavigationStyles';
import { type BottomNavItem, type BottomNavigationProps } from './BottomNavigationTypes';

/**
 * A presentational 5-tab bottom navigation bar with an optional raised primary
 * action. Stateless — pass activeKey and handle onTabPress in your navigator.
 * @param {BottomNavigationProps} props - the props for the BottomNavigation component.
 * @returns {React.ReactElement} A React Element.
 */
const BottomNavigation = ({
  items,
  activeKey,
  onTabPress,
  primaryKey,
  bottomInset = 0,
  style
}: BottomNavigationProps): React.ReactElement => {
  const { styles } = useTheme(bottomNavigationStyles);

  return (
    <View style={[styles.base, { paddingBottom: bottomInset }, style]}>
      {items.map((item: BottomNavItem) => {
        const isActive = item.key === activeKey;
        const isPrimary = item.key === primaryKey;
        const tint = isActive ? 'primary' : 'iconSecondary';

        return (
          <Pressable
            key={item.key}
            accessibilityLabel={item.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            style={styles.tab}
            onPress={() => onTabPress(item.key)}
          >
            {isPrimary ? (
              <View style={styles.primaryButton}>
                <Icon color="textOnPrimary" name={item.icon} size="md" />
              </View>
            ) : (
              <>
                <View style={styles.iconWrap}>
                  <Icon color={tint} name={item.icon} size="md" />
                  {item.badge ? (
                    <View style={styles.badge}>
                      <Badge count={item.badge} />
                    </View>
                  ) : null}
                </View>
                <Text color={isActive ? 'primary' : 'textSecondary'} variant="label">
                  {item.label}
                </Text>
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

export default memo(BottomNavigation);
