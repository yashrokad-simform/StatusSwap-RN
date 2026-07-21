import { StyleSheet } from 'react-native';
import {
  Colors,
  ComponentDefaults,
  Elevation,
  Layout,
  Radius,
  Spacing,
  type ThemeMode
} from '../../theme';

/**
 * Styles for the BottomSheet component.
 * @param {ThemeMode} theme - the current theme mode.
 * @returns {StyleSheet} the style map.
 */
export const bottomSheetStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    backdrop: {
      backgroundColor: Colors[theme]?.overlay,
      flex: 1,
      justifyContent: 'flex-end'
    },
    handle: {
      alignSelf: 'center',
      backgroundColor: Colors[theme]?.border,
      borderRadius: Radius.pill,
      height: ComponentDefaults.bottomSheet.handleHeight,
      marginBottom: Spacing.md,
      width: ComponentDefaults.bottomSheet.handleWidth
    },
    sheet: {
      ...Elevation(theme).high,
      backgroundColor: Colors[theme]?.elevated,
      borderTopLeftRadius: ComponentDefaults.bottomSheet.radius,
      borderTopRightRadius: ComponentDefaults.bottomSheet.radius,
      maxHeight: '85%',
      paddingBottom: Layout.safeAreaBottom,
      paddingHorizontal: Layout.screenPaddingHorizontal,
      paddingTop: Spacing.md
    }
  });
