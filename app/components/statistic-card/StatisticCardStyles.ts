import { StyleSheet } from 'react-native';
import { Spacing } from '../../theme';

/**
 * Static styles for the StatisticCard component (theme-independent).
 */
export const statisticCardStyles = StyleSheet.create({
  container: {
    rowGap: Spacing.sm
  },
  header: {
    alignItems: 'center',
    columnGap: Spacing.xs,
    flexDirection: 'row'
  },
  valueRow: {
    alignItems: 'flex-end',
    columnGap: Spacing.xxs,
    flexDirection: 'row'
  }
});
