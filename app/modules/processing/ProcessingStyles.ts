import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Layout, Radius, Spacing, scale, type ThemeMode } from '../../theme';

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    content: {
      alignSelf: 'center',
      maxWidth: Layout.maxContentWidth,
      paddingBottom: Spacing['3xl'],
      paddingHorizontal: Layout.screenPaddingHorizontal,
      paddingTop: Spacing.sm,
      rowGap: Spacing.md,
      width: '100%'
    },
    footer: {
      textAlign: 'center'
    },
    hero: {
      alignItems: 'center',
      rowGap: Spacing.sm
    },
    infoRow: {
      alignItems: 'flex-start',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    infoText: {
      flex: 1
    },
    notifyRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    statusActions: {
      columnGap: Spacing.sm,
      flexDirection: 'row',
      marginTop: Spacing.sm
    },
    statusBody: {
      marginTop: Spacing.xxs
    },
    statusRow: {
      alignItems: 'flex-start',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    statusText: {
      flex: 1
    },
    step: {
      alignItems: 'center',
      columnGap: Spacing.sm,
      flexDirection: 'row',
      paddingVertical: Spacing.xs
    },
    stepBadge: {
      alignItems: 'center',
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.pill,
      borderWidth: BorderWidth.medium,
      height: scale(26),
      justifyContent: 'center',
      width: scale(26)
    },
    stepBadgeCur: {
      borderColor: Colors[theme]?.primary
    },
    stepBadgeDone: {
      backgroundColor: Colors[theme]?.success,
      borderColor: Colors[theme]?.success
    }
  });

export default styles;
