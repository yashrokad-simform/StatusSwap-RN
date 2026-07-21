import { createNavigationContainerRef } from '@react-navigation/native';
import { type LinkingOptions } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef<Record<string, object | undefined>>();

export const navigateWithParam = <T extends object>(route: string, params?: T): void => {
  if (navigationRef.isReady()) {
    const target = route as string;
    if (params) {
      (navigationRef as unknown as { navigate: (name: string, params?: T) => void }).navigate(target, params);
    } else {
      (navigationRef as unknown as { navigate: (name: string) => void }).navigate(target);
    }
  }
};

export const getLinkConfiguration = <T extends Record<string, object | undefined>>(): LinkingOptions<T> => ({
  prefixes: [],
  config: {
    screens: {}
  }
});
