import { StyleSheet } from 'react-native';
import { Colors, Layout, Spacing, scale, type ThemeMode } from '../../theme';

/**
 * Themed styles for the Dashboard/Home screen. Content is capped at
 * Layout.maxContentWidth and centered so the layout stays comfortable on tablets
 * and large/landscape screens.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the screen style map.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    content: {
      alignSelf: 'center',
      maxWidth: Layout.maxContentWidth,
      paddingHorizontal: Layout.screenPaddingHorizontal,
      paddingTop: Spacing.md,
      rowGap: Spacing.md,
      width: '100%'
    },
    flexItem: {
      flex: 1
    },
    list: {
      flex: 1
    },
    listContent: {
      alignSelf: 'center',
      maxWidth: Layout.maxContentWidth,
      paddingBottom: scale(96),
      paddingHorizontal: Layout.screenPaddingHorizontal,
      width: '100%'
    },
    listHeader: {
      paddingBottom: Spacing.sm,
      paddingTop: Spacing.md,
      rowGap: Spacing.md
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    sectionHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    skeletonList: {
      rowGap: Spacing.sm
    },
    skeletonRow: {
      columnGap: Spacing.sm,
      flexDirection: 'row'
    },
    stateWrap: {
      flex: 1,
      justifyContent: 'center'
    }
  });

export default styles;
