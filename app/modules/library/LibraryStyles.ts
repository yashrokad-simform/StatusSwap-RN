import { StyleSheet } from 'react-native';
import { Colors, Layout, Spacing, type ThemeMode } from '../../theme';

const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    controls: {
      alignSelf: 'center',
      maxWidth: Layout.maxContentWidth,
      paddingHorizontal: Layout.screenPaddingHorizontal,
      paddingVertical: Spacing.sm,
      rowGap: Spacing.sm,
      width: '100%'
    },
    countRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    filters: {
      columnGap: Spacing.xs,
      flexDirection: 'row'
    },
    list: {
      alignSelf: 'center',
      maxWidth: Layout.maxContentWidth,
      paddingBottom: Spacing['3xl'],
      paddingHorizontal: Layout.screenPaddingHorizontal,
      width: '100%'
    },
    menuRow: {
      alignItems: 'center',
      columnGap: Spacing.md,
      flexDirection: 'row',
      paddingVertical: Spacing.sm
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    skeletonRow: {
      alignItems: 'center',
      columnGap: Spacing.md,
      flexDirection: 'row',
      paddingVertical: Spacing.sm
    },
    skeletonText: {
      flex: 1,
      rowGap: Spacing.xs
    },
    trailing: {
      alignItems: 'center',
      columnGap: Spacing.xs,
      flexDirection: 'row'
    }
  });

export default styles;
