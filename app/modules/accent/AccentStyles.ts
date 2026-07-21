import { StyleSheet } from 'react-native';
import { Colors, Layout, Spacing, type ThemeMode } from '../../theme';

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    accentList: {
      rowGap: Spacing.sm
    },
    cancel: {
      marginTop: Spacing.xs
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
    continue: {
      marginTop: Spacing.md
    },
    helper: {
      marginTop: Spacing.xs,
      textAlign: 'center'
    },
    infoRow: {
      alignItems: 'center',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    infoText: {
      flex: 1
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    sliderCap: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: Spacing.xxs
    },
    sourceRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    }
  });

export default styles;
