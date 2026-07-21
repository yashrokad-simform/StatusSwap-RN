import { StyleSheet } from 'react-native';
import { Spacing } from '../../../theme';

/** Static layout styles for the usage summary block. */
export const usageSummaryStyles = StyleSheet.create({
  container: {
    rowGap: Spacing.sm
  },
  ringInfo: {
    flex: 1,
    rowGap: Spacing.xxs
  },
  ringRow: {
    alignItems: 'center',
    columnGap: Spacing.lg,
    flexDirection: 'row'
  },
  row: {
    columnGap: Spacing.sm,
    flexDirection: 'row'
  },
  statCard: {
    flex: 1
  }
});
