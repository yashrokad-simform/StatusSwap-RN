import React, { memo } from 'react';
import { View } from 'react-native';
import { Card } from '../card';
import { Icon } from '../icon';
import { ProgressBar } from '../progress-bar';
import { Text } from '../text';
import { statisticCardStyles } from './StatisticCardStyles';
import { type StatisticCardProps } from './StatisticCardTypes';

/**
 * A metric card: label, large value with optional unit, optional icon, optional
 * progress bar, and optional caption. Composes Card, Text, Icon, and ProgressBar.
 * @param {StatisticCardProps} props - the props for the StatisticCard component.
 * @returns {React.ReactElement} A React Element.
 */
const StatisticCard = ({
  label,
  value,
  unit,
  icon,
  accent = 'primary',
  progress,
  caption,
  style
}: StatisticCardProps): React.ReactElement => (
  <Card style={style} variant="default">
    <View style={statisticCardStyles.container}>
      <View style={statisticCardStyles.header}>
        {icon ? <Icon color={accent} name={icon} size="sm" /> : null}
        <Text color="textSecondary" variant="label">
          {label}
        </Text>
      </View>
      <View style={statisticCardStyles.valueRow}>
        <Text variant="numericMedium">{value}</Text>
        {unit ? (
          <Text color="textSecondary" variant="subtitle">
            {unit}
          </Text>
        ) : null}
      </View>
      {progress === undefined ? null : <ProgressBar color={accent} value={progress} />}
      {caption ? (
        <Text color="textSecondary" variant="caption">
          {caption}
        </Text>
      ) : null}
    </View>
  </Card>
);

export default memo(StatisticCard);
