import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Avatar, Badge, Header, IconButton } from '../../../components';
import { HomeStrings } from '../HomeStrings';
import { dashboardHeaderStyles } from './DashboardHeaderStyles';
import { type DashboardHeaderProps } from './DashboardHeaderTypes';

/**
 * The dashboard app bar: tappable avatar, greeting + subtitle, and a
 * notification button with an unread badge. Composes the DS Header.
 * @param {DashboardHeaderProps} props - the props for the DashboardHeader.
 * @returns {React.ReactElement} A React Element.
 */
const DashboardHeader = ({
  greeting,
  userName,
  subtitle,
  avatar,
  unreadCount,
  onPressNotifications,
  onPressAvatar
}: DashboardHeaderProps): React.ReactElement => (
  <Header
    leading={
      <Pressable accessibilityLabel={HomeStrings.avatarA11y} accessibilityRole="button" onPress={onPressAvatar}>
        <Avatar name={userName} size="md" source={avatar} />
      </Pressable>
    }
    rightActions={
      <View style={dashboardHeaderStyles.notification}>
        <IconButton
          accessibilityLabel={HomeStrings.notificationsA11y}
          name="bell"
          variant="ghost"
          onPress={onPressNotifications}
        />
        {unreadCount > 0 ? (
          <View style={dashboardHeaderStyles.badge}>
            <Badge count={unreadCount} />
          </View>
        ) : null}
      </View>
    }
    subtitle={subtitle}
    title={`${greeting}, ${userName}`}
  />
);

export default memo(DashboardHeader);
