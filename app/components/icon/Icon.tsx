import { Feather } from '@expo/vector-icons';
import React, { memo } from 'react';
import { useTheme } from '../../hooks';
import { Colors, IconSize } from '../../theme';
import { type IconProps } from './IconTypes';

/**
 * A theme-aware icon wrapper around @expo/vector-icons (Feather outline set).
 * Size and color are resolved from design-system tokens.
 * @param {IconProps} props - the props for the Icon component.
 * @returns {React.ReactElement} A React Element.
 */
const Icon = ({ name, size = 'md', color = 'iconPrimary', style }: IconProps): React.ReactElement => {
  const { theme } = useTheme();
  const resolvedSize = typeof size === 'number' ? size : IconSize[size];

  return <Feather color={Colors[theme]?.[color]} name={name} size={resolvedSize} style={style} />;
};

export default memo(Icon);
