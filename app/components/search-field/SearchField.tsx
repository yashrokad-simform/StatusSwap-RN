import React, { memo, forwardRef } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, HitSlop } from '../../theme';
import { Icon } from '../icon';
import { searchFieldStyles } from './SearchFieldStyles';
import { type SearchFieldProps } from './SearchFieldTypes';

/**
 * A rounded search input with a leading search glyph and a clear affordance.
 * Forwards a ref to the underlying TextInput.
 * @param {SearchFieldProps} props - the props for the SearchField component.
 * @returns {React.ReactElement} A React Element.
 */
const SearchField = forwardRef<TextInput, SearchFieldProps>(
  ({ value, onChangeText, onClear, placeholder = 'Search', containerStyle, ...rest }, ref) => {
    const { styles, theme } = useTheme(searchFieldStyles);

    const handleClear = (): void => {
      onChangeText('');
      onClear?.();
    };

    return (
      <View accessibilityRole="search" style={[styles.container, containerStyle]}>
        <Icon color="iconSecondary" name="search" size="sm" />
        <TextInput
          ref={ref}
          placeholder={placeholder}
          placeholderTextColor={Colors[theme]?.placeholder}
          returnKeyType="search"
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          {...rest}
        />
        {value.length > 0 ? (
          <Pressable accessibilityLabel="Clear search" accessibilityRole="button" hitSlop={HitSlop} onPress={handleClear}>
            <Icon color="iconSecondary" name="x" size="sm" />
          </Pressable>
        ) : null}
      </View>
    );
  }
);

SearchField.displayName = 'SearchField';

export default memo(SearchField);
