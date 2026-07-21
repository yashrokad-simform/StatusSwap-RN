import { StyleSheet } from 'react-native';
import { Spacing } from '../../../theme';

/** Static styles for the ProjectRow trailing cluster. */
export const projectRowStyles = StyleSheet.create({
  trailing: {
    alignItems: 'center',
    columnGap: Spacing.xs,
    flexDirection: 'row'
  }
});
