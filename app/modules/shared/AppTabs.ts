import { type BottomNavItem } from '../../components';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';

/** The consistent 5-item bottom navigation shown across the MVP screens. */
export const APP_TABS: BottomNavItem[] = [
  { icon: 'home', key: 'home', label: 'Home' },
  { icon: 'folder', key: 'library', label: 'Library' },
  { icon: 'plus', key: 'create', label: 'Create' },
  { icon: 'user', key: 'profile', label: 'Profile' },
  { icon: 'settings', key: 'settings', label: 'Settings' }
];

/**
 * Routes a bottom-nav tap to the matching screen. Profile/Settings are out of
 * MVP scope (no destination yet).
 * @param {string} key - the tapped tab key.
 */
export const handleTabPress = (key: string): void => {
  if (key === 'home') {
    navigateWithParam(ROUTES.Home);
  } else if (key === 'library') {
    navigateWithParam(ROUTES.Library);
  } else if (key === 'create') {
    navigateWithParam(ROUTES.NewProject);
  }
  // TODO(nav): Profile / Settings screens are outside the locked 6-screen MVP.
};
