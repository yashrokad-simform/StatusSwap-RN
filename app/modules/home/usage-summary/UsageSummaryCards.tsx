import React, { memo } from 'react';
import { View } from 'react-native';
import { Card, ProgressRing, StatisticCard, Text } from '../../../components';
import { HomeStrings } from '../HomeStrings';
import { usageSummaryStyles } from './UsageSummaryStyles';
import { type UsageSummaryCardsProps } from './UsageSummaryTypes';

/**
 * The monthly-usage block: a plan-usage ring (used vs. plan minutes) plus
 * per-kind Audio/Video minute cards. Composes DS Card, ProgressRing, and
 * StatisticCard.
 * @param {UsageSummaryCardsProps} props - the props for the UsageSummaryCards.
 * @returns {React.ReactElement} A React Element.
 */
const UsageSummaryCards = ({ usage }: UsageSummaryCardsProps): React.ReactElement => {
  const progress = usage.planMinutes > 0 ? usage.usedMinutes / usage.planMinutes : 0;
  const percent = Math.round(progress * 100);

  return (
    <View style={usageSummaryStyles.container}>
      <Card variant="hero">
        <View style={usageSummaryStyles.ringRow}>
          <ProgressRing holeColor="elevated" value={progress}>
            <Text variant="h3">{`${percent}%`}</Text>
          </ProgressRing>
          <View style={usageSummaryStyles.ringInfo}>
            <Text color="textSecondary" variant="label">
              {HomeStrings.usageTitle}
            </Text>
            <Text variant="numericMedium">{`${usage.usedMinutes}`}</Text>
            <Text color="textSecondary" variant="bodySmall">
              {`${HomeStrings.usageOf} ${usage.planMinutes} ${HomeStrings.minutesUnit}`}
            </Text>
          </View>
        </View>
      </Card>
      <View style={usageSummaryStyles.row}>
        <StatisticCard
          accent="secondary"
          icon="mic"
          label={HomeStrings.audioLabel}
          style={usageSummaryStyles.statCard}
          unit={HomeStrings.minutesUnit}
          value={`${usage.audioMinutes}`}
        />
        <StatisticCard
          accent="accent"
          icon="video"
          label={HomeStrings.videoLabel}
          style={usageSummaryStyles.statCard}
          unit={HomeStrings.minutesUnit}
          value={`${usage.videoMinutes}`}
        />
      </View>
    </View>
  );
};

export default memo(UsageSummaryCards);
