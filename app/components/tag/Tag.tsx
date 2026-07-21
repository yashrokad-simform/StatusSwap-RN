import React, { memo } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, type ColorToken } from '../../theme';
import { Text } from '../text';
import { tagStyles } from './TagStyles';
import { type TagProps } from './TagTypes';

/**
 * A small, non-interactive label pill (status/category marker).
 * @param {TagProps} props - the props for the Tag component.
 * @returns {React.ReactElement} A React Element.
 */
const Tag = ({ label, variant = 'subtle', color = 'accent', style }: TagProps): React.ReactElement => {
  const { theme } = useTheme();
  const isSolid = variant === 'solid';
  const backgroundColor = isSolid ? Colors[theme]?.[color] : Colors[theme]?.surface;
  const contentColor: ColorToken = isSolid ? 'textOnPrimary' : color;

  return (
    <View style={[tagStyles.base, { backgroundColor }, style]}>
      <Text color={contentColor} variant="label">
        {label}
      </Text>
    </View>
  );
};

export default memo(Tag);
