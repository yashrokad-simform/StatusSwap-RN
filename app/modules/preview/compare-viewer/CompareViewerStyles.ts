import { StyleSheet } from 'react-native';
import { BorderWidth, Colors, Radius, Spacing, scale, type ThemeMode } from '../../../theme';

export const compareViewerStyles = (theme: ThemeMode) =>
  StyleSheet.create({
    face: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.pill,
      height: scale(74),
      justifyContent: 'center',
      width: scale(74)
    },
    handle: {
      backgroundColor: Colors[theme]?.textPrimary,
      bottom: 0,
      marginLeft: scale(-1),
      position: 'absolute',
      top: 0,
      width: scale(2)
    },
    inner: {
      alignItems: 'center',
      height: '100%',
      justifyContent: 'center'
    },
    knob: {
      alignItems: 'center',
      backgroundColor: Colors[theme]?.textPrimary,
      borderRadius: Radius.pill,
      height: scale(32),
      justifyContent: 'center',
      marginLeft: scale(-16),
      marginTop: scale(-16),
      position: 'absolute',
      top: '50%',
      width: scale(32)
    },
    pane: {
      alignItems: 'center',
      bottom: 0,
      justifyContent: 'center',
      left: 0,
      position: 'absolute',
      right: 0,
      top: 0
    },
    paneOrig: {
      backgroundColor: Colors[theme]?.card,
      overflow: 'hidden',
      right: undefined
    },
    paneProc: {
      backgroundColor: Colors[theme]?.elevated
    },
    tag: {
      backgroundColor: Colors[theme]?.surface,
      borderRadius: Radius.pill,
      left: Spacing.sm,
      paddingHorizontal: Spacing.sm,
      paddingVertical: scale(3),
      position: 'absolute',
      top: Spacing.sm
    },
    tagProc: {
      backgroundColor: Colors[theme]?.primary,
      left: undefined,
      right: Spacing.sm
    },
    wrap: {
      borderColor: Colors[theme]?.border,
      borderRadius: Radius.lg,
      borderWidth: BorderWidth.thin,
      height: scale(230),
      overflow: 'hidden'
    }
  });
