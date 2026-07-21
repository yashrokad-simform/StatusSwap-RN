import { StyleSheet } from 'react-native';
import { scale } from '../../../theme';

/** Static styles for the DashboardHeader (badge overlay on the bell). */
export const dashboardHeaderStyles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: scale(4),
    top: scale(4)
  },
  notification: {
    position: 'relative'
  }
});
