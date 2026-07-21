import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Icon, Text } from '../../../components';
import { useTheme } from '../../../hooks';
import styleSheet from '../NewProjectStyles';
import { type ActionCardProps } from './ActionCardTypes';

/**
 * A single job-creation path card (icon + title + helper + chevron).
 * @param {ActionCardProps} props - the props for the ActionCard.
 * @returns {React.ReactElement} A React Element.
 */
const ActionCard = ({ title, helper, icon, color, onPress }: ActionCardProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <Pressable accessibilityLabel={title} accessibilityRole="button" style={styles.actionCard} onPress={onPress}>
      <View style={styles.actionIcon}>
        <Icon color={color} name={icon} size="md" />
      </View>
      <View style={styles.actionBody}>
        <Text variant="body">{title}</Text>
        <Text color="textSecondary" variant="bodySmall">
          {helper}
        </Text>
      </View>
      <Icon color="iconSecondary" name="chevron-right" size="sm" />
    </Pressable>
  );
};

export default memo(ActionCard);
