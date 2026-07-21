import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Layout, Radius, Spacing, scale, type ThemeMode } from '../../theme';

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    actionBody: {
      flex: 1
    },
    actionCard: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.card,
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.lg,
      borderWidth: BorderWidth.thin,
      columnGap: Spacing.md,
      flexDirection: 'row',
      padding: Spacing.md
    },
    actionIcon: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.md,
      height: scale(46),
      justifyContent: 'center',
      width: scale(46)
    },
    cards: {
      rowGap: Spacing.sm
    },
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
    infoRow: {
      alignItems: 'flex-start',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    infoText: {
      flex: 1
    },
    linkButton: {
      marginTop: Spacing.sm
    },
    minutesRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    minutesValue: {
      marginTop: Spacing.xs
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    sheetActions: {
      marginTop: Spacing.md,
      rowGap: Spacing.sm
    },
    sheetBody: {
      marginTop: Spacing.xs
    }
  });

export default styles;
