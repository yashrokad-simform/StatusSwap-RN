import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Radius, Spacing, scale, type ThemeMode } from '../../../theme';

export const accentCardStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.card,
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.lg,
      borderWidth: BorderWidth.medium,
      columnGap: Spacing.md,
      flexDirection: 'row',
      padding: Spacing.md
    },
    dot: {
      backgroundColor: Colors[theme]?.primary,
      borderRadius: Radius.pill,
      height: scale(11),
      width: scale(11)
    },
    flag: {
      fontSize: scale(26)
    },
    name: {
      flex: 1
    },
    radio: {
      alignItems: 'center',
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.pill,
      borderWidth: BorderWidth.medium,
      height: scale(22),
      justifyContent: 'center',
      width: scale(22)
    },
    radioOn: {
      borderColor: Colors[theme]?.primary
    },
    selected: {
      borderColor: Colors[theme]?.primary
    }
  });
