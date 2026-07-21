import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { type ThemeMode, ThemeModeEnum } from '../theme';

export type ThemeStyleFactory<T = Record<string, unknown>> = (theme: ThemeMode) => T;

export const useTheme = <T extends Record<string, unknown> = Record<string, unknown>>(
  styleSheet?: ThemeStyleFactory<T> | T
) => {
  const colorScheme = useColorScheme();
  const theme: ThemeMode = colorScheme === 'dark' ? ThemeModeEnum.dark : ThemeModeEnum.light;
  const resolvedStyles = useMemo(() => {
    if (!styleSheet) {
      return undefined;
    }
    if (typeof styleSheet === 'function') {
      return (styleSheet as ThemeStyleFactory<T>)(theme);
    }
    return styleSheet;
  }, [styleSheet, theme]);

  return {
    theme,
    isDark: theme === 'dark',
    styles: resolvedStyles
  };
};
