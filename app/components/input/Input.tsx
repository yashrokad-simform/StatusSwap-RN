import React, { memo, forwardRef, useState } from 'react';
import {
  Pressable,
  TextInput,
  View,
  type NativeSyntheticEvent,
  type TextInputFocusEventData
} from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, HitSlop } from '../../theme';
import { Icon } from '../icon';
import { Text } from '../text';
import { inputStyles } from './InputStyles';
import { type InputProps } from './InputTypes';

/**
 * The base text field: label, helper/error text, optional icons, focus + error
 * styling, and an optional password visibility toggle. Forwards a ref to the
 * underlying TextInput.
 * @param {InputProps} props - the props for the Input component.
 * @returns {React.ReactElement} A React Element.
 */
const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      onRightIconPress,
      rightIconAccessibilityLabel,
      showPasswordToggle = false,
      secureTextEntry,
      multiline = false,
      editable = true,
      containerStyle,
      inputStyle,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const { styles, theme } = useTheme(inputStyles);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isSecure, setIsSecure] = useState<boolean>(Boolean(secureTextEntry));

    const hasError = Boolean(error);
    const borderColor = hasError
      ? Colors[theme]?.error
      : isFocused
        ? Colors[theme]?.primary
        : Colors[theme]?.border;

    const handleFocus = (event: NativeSyntheticEvent<TextInputFocusEventData>): void => {
      setIsFocused(true);
      onFocus?.(event);
    };

    const handleBlur = (event: NativeSyntheticEvent<TextInputFocusEventData>): void => {
      setIsFocused(false);
      onBlur?.(event);
    };

    const resolvedRightIcon = showPasswordToggle ? (isSecure ? 'eye-off' : 'eye') : rightIcon;
    const handleRightIconPress = showPasswordToggle
      ? (): void => setIsSecure((previous) => !previous)
      : onRightIconPress;
    const rightIconLabel = showPasswordToggle
      ? isSecure
        ? 'Show password'
        : 'Hide password'
      : rightIconAccessibilityLabel;

    return (
      <View style={[styles.container, containerStyle]}>
        {label ? (
          <Text color="textSecondary" variant="label">
            {label}
          </Text>
        ) : null}
        <View
          style={[
            styles.fieldRow,
            multiline && styles.fieldRowMultiline,
            { borderColor },
            !editable && styles.disabled
          ]}
        >
          {leftIcon ? <Icon color="iconSecondary" name={leftIcon} size="sm" /> : null}
          <TextInput
            ref={ref}
            editable={editable}
            multiline={multiline}
            placeholderTextColor={Colors[theme]?.placeholder}
            secureTextEntry={showPasswordToggle ? isSecure : secureTextEntry}
            style={[styles.input, multiline && styles.inputMultiline, inputStyle]}
            onBlur={handleBlur}
            onFocus={handleFocus}
            {...rest}
          />
          {resolvedRightIcon ? (
            <Pressable
              accessibilityLabel={rightIconLabel}
              accessibilityRole="button"
              disabled={!handleRightIconPress}
              hitSlop={HitSlop}
              onPress={handleRightIconPress}
            >
              <Icon color="iconSecondary" name={resolvedRightIcon} size="sm" />
            </Pressable>
          ) : null}
        </View>
        {error || helperText ? (
          <Text color={hasError ? 'error' : 'textSecondary'} variant="caption">
            {error ?? helperText}
          </Text>
        ) : null}
      </View>
    );
  }
);

Input.displayName = 'Input';

export default memo(Input);
