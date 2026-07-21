import { type ImageSourcePropType } from 'react-native';

/**
 * Props for the DashboardHeader.
 * @property {string} greeting - time-of-day greeting.
 * @property {string} userName - signed-in user's display name.
 * @property {string} subtitle - supporting line under the greeting.
 * @property {ImageSourcePropType} [avatar] - avatar image source.
 * @property {number} unreadCount - unread notification count for the badge.
 * @property {() => void} onPressNotifications - notifications press handler.
 * @property {() => void} onPressAvatar - avatar press handler.
 */
export interface DashboardHeaderProps {
  greeting: string;
  userName: string;
  subtitle: string;
  avatar?: ImageSourcePropType;
  unreadCount: number;
  onPressNotifications: () => void;
  onPressAvatar: () => void;
}
