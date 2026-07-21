import { type StyleProp, type ViewStyle } from 'react-native';
import { type IconName } from '../icon';

/**
 * A single bottom-navigation destination.
 * @property {string} key - unique tab identifier (also the route key).
 * @property {string} label - tab label.
 * @property {IconName} icon - Feather glyph for the tab.
 * @property {number} [badge] - optional badge count on the tab.
 */
export interface BottomNavItem {
  key: string;
  label: string;
  icon: IconName;
  badge?: number;
}

/**
 * Props for the BottomNavigation component (presentational; wire onTabPress to
 * your navigator).
 * @property {BottomNavItem[]} items - ordered tab destinations.
 * @property {string} activeKey - currently active tab key.
 * @property {(key: string) => void} onTabPress - tab press handler.
 * @property {string} [primaryKey] - key rendered as a raised primary (magenta) action.
 * @property {number} [bottomInset] - safe-area bottom inset to pad by.
 */
export interface BottomNavigationProps {
  items: BottomNavItem[];
  activeKey: string;
  onTabPress: (key: string) => void;
  primaryKey?: string;
  bottomInset?: number;
  style?: StyleProp<ViewStyle>;
}
