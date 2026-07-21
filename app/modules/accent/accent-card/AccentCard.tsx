import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../../hooks';
import { Text } from '../../../components';
import { accentCardStyles } from './AccentCardStyles';
import { type AccentCardProps } from './AccentCardTypes';

/**
 * A selectable target-accent card: flag · name · radio. Magenta border when
 * selected.
 * @param {AccentCardProps} props - the props for the AccentCard.
 * @returns {React.ReactElement} A React Element.
 */
const AccentCard = ({ flag, name, selected, onPress }: AccentCardProps): React.ReactElement => {
  const { styles } = useTheme(accentCardStyles);

  return (
    <Pressable
      accessibilityLabel={name}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.base, selected && styles.selected]}
      onPress={onPress}
    >
      <Text style={styles.flag} variant="h2">
        {flag}
      </Text>
      <Text style={styles.name} variant="body">
        {name}
      </Text>
      <View style={[styles.radio, selected && styles.radioOn]}>{selected ? <View style={styles.dot} /> : null}</View>
    </Pressable>
  );
};

export default memo(AccentCard);
