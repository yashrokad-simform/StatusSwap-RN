import { StyleSheet } from 'react-native';
import { Colors, Layout, Radius, Spacing, scale, type ThemeMode } from '../../theme';

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    adjust: {
      marginTop: Spacing.xs
    },
    approve: {
      marginTop: Spacing.md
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
    discard: {
      marginTop: Spacing.xs
    },
    infoRow: {
      alignItems: 'center',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    infoText: {
      flex: 1
    },
    lockNote: {
      alignItems: 'center',
      columnGap: Spacing.xxs,
      flexDirection: 'row',
      marginTop: Spacing.xs
    },
    playFill: {
      backgroundColor: Colors[theme]?.primary,
      borderRadius: Radius.pill,
      height: scale(4),
      width: '18%'
    },
    playRow: {
      alignItems: 'center',
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    playTrack: {
      backgroundColor: Colors[theme]?.border,
      borderRadius: Radius.pill,
      flex: 1,
      height: scale(4)
    },
    qualityChips: {
      columnGap: Spacing.xs,
      flexDirection: 'row'
    },
    qualityRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    shareCircle: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.lg,
      borderWidth: scale(1),
      height: scale(52),
      justifyContent: 'center',
      marginBottom: Spacing.xs,
      width: scale(52)
    },
    shareGrid: {
      columnGap: Spacing.md,
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: Spacing.sm,
      rowGap: Spacing.md
    },
    shareItem: {
      alignItems: 'center',
      width: scale(64)
    },
    summaryRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: scale(3)
    },
    time: {
      width: scale(36)
    }
  });

export default styles;
