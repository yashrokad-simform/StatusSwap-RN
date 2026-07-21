import React, { type ReactElement } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomNavigation,
  BottomSheet,
  Button,
  Card,
  Header,
  Icon,
  Input,
  Text,
  type ColorToken,
  type IconName
} from '../../components';
import { useTheme } from '../../hooks';
import { ActionCard } from './action-card';
import styleSheet from './NewProjectStyles';
import useNewProject from './useNewProject';
import { APP_TABS, handleTabPress, type JobSourceKind } from '../shared';

interface CardDef {
  title: string;
  helper: string;
  icon: IconName;
  color: ColorToken;
  source: JobSourceKind;
  path: 'record' | 'file' | 'link';
}

const CARDS: CardDef[] = [
  { color: 'primary', helper: 'Camera + mic', icon: 'camera', path: 'record', source: 'Video', title: 'Record Video' },
  { color: 'secondary', helper: 'Audio-only accent clarity', icon: 'mic', path: 'record', source: 'Audio', title: 'Record Audio' },
  { color: 'warning', helper: 'Upload video and add narration', icon: 'headphones', path: 'file', source: 'Video', title: 'Voice-Over' },
  { color: 'success', helper: 'Capture screen with voice-over', icon: 'monitor', path: 'record', source: 'Video', title: 'Screen Recording' },
  { color: 'iconPrimary', helper: 'Audio or video', icon: 'upload', path: 'file', source: 'Video', title: 'Upload File' },
  { color: 'iconPrimary', helper: 'YouTube, Vimeo, Google Drive', icon: 'link', path: 'link', source: 'Video', title: 'Paste Public Link' }
];

/**
 * New Recording / Upload / Link entry screen — all valid job-creation paths,
 * with permission/file/notify sheets and inline public-link validation.
 * @returns {ReactElement} A React Element.
 */
function NewProjectScreen(): ReactElement {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const np = useNewProject();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header subtitle="Choose how you want to create your content" title="New Project" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card variant="outlined">
          <View style={styles.minutesRow}>
            <View>
              <Text color="textSecondary" variant="label">
                Minutes Remaining
              </Text>
              <Text style={styles.minutesValue} variant="body">
                Audio 54.3 · Video 34.8
              </Text>
            </View>
            <Icon color="iconSecondary" name="clock" size="md" />
          </View>
        </Card>

        <View style={styles.cards}>
          {CARDS.map((def) => (
            <ActionCard
              key={def.title}
              color={def.color}
              helper={def.helper}
              icon={def.icon}
              title={def.title}
              onPress={() => np.onPickCard(def.source, def.path)}
            />
          ))}
        </View>

        {np.linkOpen ? (
          <Card>
            <Input
              autoCapitalize="none"
              error={np.linkValid === false ? 'Use a public YouTube, Vimeo, or Google Drive link' : undefined}
              helperText={np.linkValid === true ? 'Link supported' : 'Paste a public link'}
              keyboardType="url"
              label="Paste public link"
              leftIcon="link"
              placeholder="https://"
              value={np.link}
              onChangeText={np.onChangeLink}
            />
            <Button
              disabled={!np.linkValid}
              leftIcon={<Icon color="textOnPrimary" name="link" size="sm" />}
              style={styles.linkButton}
              title="Import Link"
              onPress={np.onImportLink}
            />
          </Card>
        ) : null}

        <Card variant="outlined">
          <View style={styles.infoRow}>
            <Icon color="accent" name="info" size="sm" />
            <Text color="textSecondary" style={styles.infoText} variant="bodySmall">
              Max video length: 3 minutes · Max audio length: 5 minutes · One file or link per job
            </Text>
          </View>
        </Card>

        <Text color="textSecondary" style={styles.footer} variant="bodySmall">
          Best for recorded pitches, demos, courses, and creator content
        </Text>
      </ScrollView>

      <BottomNavigation
        activeKey="create"
        bottomInset={insets.bottom}
        items={APP_TABS}
        primaryKey="create"
        onTabPress={handleTabPress}
      />

      <BottomSheet visible={np.sheet === 'camera'} onDismiss={np.onCloseSheet}>
        <Text variant="h4">Allow camera and microphone access</Text>
        <Text color="textSecondary" style={styles.sheetBody} variant="bodyMedium">
          StatusSwap needs access to record your video and audio.
        </Text>
        <View style={styles.sheetActions}>
          <Button title="Allow Access" onPress={np.onAllow} />
          <Button title="Not Now" variant="ghost" onPress={np.onCloseSheet} />
        </View>
      </BottomSheet>

      <BottomSheet visible={np.sheet === 'file'} onDismiss={np.onCloseSheet}>
        <Text variant="h4">Allow media access</Text>
        <Text color="textSecondary" style={styles.sheetBody} variant="bodyMedium">
          Select audio or video from your device.
        </Text>
        <View style={styles.sheetActions}>
          <Button title="Continue" onPress={np.onAllow} />
          <Button title="Cancel" variant="ghost" onPress={np.onCloseSheet} />
        </View>
      </BottomSheet>

      <BottomSheet visible={np.sheet === 'notify'} onDismiss={np.onFinishSetup}>
        <Text variant="h4">Get notified when your output is ready</Text>
        <Text color="textSecondary" style={styles.sheetBody} variant="bodyMedium">
          We'll let you know the moment processing finishes.
        </Text>
        <View style={styles.sheetActions}>
          <Button title="Turn On Notifications" onPress={np.onFinishSetup} />
          <Button title="Maybe Later" variant="ghost" onPress={np.onFinishSetup} />
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

export default NewProjectScreen;
