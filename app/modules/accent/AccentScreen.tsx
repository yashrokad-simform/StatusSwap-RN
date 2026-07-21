import { useNavigation } from '@react-navigation/native';
import React, { type ReactElement } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomNavigation,
  Button,
  Card,
  Header,
  Icon,
  SegmentedControl,
  StepSlider,
  Text
} from '../../components';
import { useTheme } from '../../hooks';
import { AccentCard } from './accent-card';
import styleSheet from './AccentStyles';
import useAccent from './useAccent';
import { ACCENTS, APP_TABS, KIND_ICON, handleTabPress } from '../shared';

const GENDER_OPTIONS = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' }
];

/**
 * Target Accent Selection & Controls — accent cards, voice-gender toggle, and
 * the two 1–6 tuning sliders. Continue is disabled until an accent is chosen.
 * @returns {ReactElement} A React Element.
 */
function AccentScreen(): ReactElement {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const a = useAccent();
  const isVideo = a.job.source === 'Video';

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header showBack subtitle="Select the accent you want for this output" title="Choose Target Accent" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card variant="outlined">
          <View style={styles.sourceRow}>
            <View>
              <Text color="textSecondary" variant="label">
                Source: {a.job.sourceLabel}
              </Text>
              <Text color="textSecondary" variant="bodySmall">
                Length: {a.job.length}
              </Text>
            </View>
            <Icon color="iconSecondary" name={KIND_ICON[a.job.source]} size="md" />
          </View>
        </Card>

        <Card variant="outlined">
          <View style={styles.infoRow}>
            <Icon color="success" name="shield" size="sm" />
            <Text style={styles.infoText} variant="bodySmall">
              Your original voice, emotion, and identity stay intact
            </Text>
          </View>
        </Card>

        <View style={styles.accentList}>
          {ACCENTS.map((accent) => (
            <AccentCard
              key={accent.id}
              flag={accent.flag}
              name={accent.name}
              selected={a.accentId === accent.id}
              onPress={() => a.onPickAccent(accent.id)}
            />
          ))}
        </View>

        <Text color="textSecondary" variant="bodySmall">
          {isVideo ? 'Lip-sync will be aligned automatically for video output' : 'Audio-only output will be processed for clarity'}
        </Text>

        <Text color="textSecondary" variant="label">
          Voice Gender
        </Text>
        <SegmentedControl options={GENDER_OPTIONS} value={a.gender} onChange={a.onGender} />

        <View>
          <View style={styles.sliderCap}>
            <Text color="textSecondary" variant="label">
              Accent Softening
            </Text>
            <Text color="primary" variant="body">
              {a.softening}/6
            </Text>
          </View>
          <StepSlider accessibilityLabel="Accent Softening" color="primary" value={a.softening} onChange={a.onSoftening} />
        </View>

        <View>
          <View style={styles.sliderCap}>
            <Text color="textSecondary" variant="label">
              Noise Cancellation
            </Text>
            <Text color="secondary" variant="body">
              {a.noise}/6
            </Text>
          </View>
          <StepSlider accessibilityLabel="Noise Cancellation" color="secondary" value={a.noise} onChange={a.onNoise} />
        </View>

        <Text color="textSecondary" variant="bodySmall">
          Default: US Professional – Balanced (3/6)
        </Text>

        <Card variant="outlined">
          <View style={styles.infoRow}>
            <Icon color="success" name="check-circle" size="sm" />
            <Text style={styles.infoText} variant="bodySmall">
              You can review the result before any minutes are deducted
            </Text>
          </View>
        </Card>

        <Button disabled={!a.canContinue} style={styles.continue} title="Continue" onPress={a.onContinue} />
        {a.canContinue ? null : (
          <Text color="textSecondary" style={styles.helper} variant="bodySmall">
            Select one accent to continue
          </Text>
        )}
        <Button style={styles.cancel} title="Cancel Project" variant="ghost" onPress={a.onCancel} />
      </ScrollView>

      <BottomNavigation
        activeKey="create"
        bottomInset={insets.bottom}
        items={APP_TABS}
        primaryKey="create"
        onTabPress={handleTabPress}
      />
    </SafeAreaView>
  );
}

export default AccentScreen;
