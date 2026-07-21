import { useNavigation } from '@react-navigation/native';
import React, { type ReactElement } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomNavigation,
  BottomSheet,
  Button,
  Card,
  Chip,
  ConfirmationDialog,
  Header,
  Icon,
  IconButton,
  Text,
  Toast
} from '../../components';
import { useTheme } from '../../hooks';
import { CompareViewer } from './compare-viewer';
import styleSheet from './PreviewStyles';
import usePreview from './usePreview';
import { APP_TABS, handleTabPress } from '../shared';

const SHARE_TARGETS = ['YouTube', 'Instagram', 'TikTok', 'LinkedIn', 'WhatsApp'];

/**
 * Preview & Approval — before/after wipe, playback, output summary, and the
 * preview-before-charge approval flow with share + discard paths.
 * @returns {ReactElement} A React Element.
 */
function PreviewScreen(): ReactElement {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const pv = usePreview();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header showBack title="Preview Your Result" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <CompareViewer wipe={pv.wipe} onWipe={pv.onWipe} />

        <Card variant="outlined">
          <View style={styles.playRow}>
            <IconButton
              accessibilityLabel={pv.playing ? 'Pause' : 'Play'}
              name={pv.playing ? 'pause' : 'play'}
              size="small"
              variant="tonal"
              onPress={pv.onTogglePlay}
            />
            <Text color="textSecondary" style={styles.time} variant="caption">
              0:12
            </Text>
            <View style={styles.playTrack}>
              <View style={styles.playFill} />
            </View>
            <Text color="textSecondary" style={styles.time} variant="caption">
              {pv.job.length}
            </Text>
          </View>
        </Card>

        <Card variant="outlined">
          <View style={styles.infoRow}>
            <Icon color="success" name="check-circle" size="sm" />
            <Text style={styles.infoText} variant="body">
              No minutes deducted yet
            </Text>
          </View>
        </Card>

        <Card>
          <View style={styles.summaryRow}>
            <Text color="textSecondary" variant="label">
              Target Accent
            </Text>
            <Text variant="bodyMedium">{pv.job.accentName ?? 'US Professional'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text color="textSecondary" variant="label">
              Accent Softening
            </Text>
            <Text variant="bodyMedium">{pv.job.softening}/6</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text color="textSecondary" variant="label">
              Noise Cancellation
            </Text>
            <Text variant="bodyMedium">{pv.job.noise}/6</Text>
          </View>
        </Card>

        <Card variant="outlined">
          <View style={styles.qualityRow}>
            <Text color="textSecondary" variant="label">
              Output details
            </Text>
            <View style={styles.qualityChips}>
              <Chip label="1080p" selected variant="filter" />
              <Chip disabled label="4K" variant="filter" />
            </View>
          </View>
          <Text color="textSecondary" style={styles.infoText} variant="bodySmall">
            Output: {pv.job.source} · Resolution: 1080p · Duration: {pv.job.length}
          </Text>
          <View style={styles.lockNote}>
            <Icon color="warning" name="lock" size="xs" />
            <Text color="warning" variant="caption">
              4K available on higher plans
            </Text>
          </View>
        </Card>

        <Button style={styles.approve} title="Approve & Export" onPress={pv.onApprove} />
        <Button style={styles.adjust} title="Adjust Settings" variant="secondary" onPress={pv.onAdjust} />
        <Button style={styles.discard} title="Discard" variant="ghost" onPress={pv.onDiscard} />
      </ScrollView>

      <BottomNavigation
        activeKey="create"
        bottomInset={insets.bottom}
        items={APP_TABS}
        primaryKey="create"
        onTabPress={handleTabPress}
      />

      <ConfirmationDialog
        cancelLabel="Cancel"
        confirmLabel="Approve & Export"
        message="Minutes will be deducted only after approval."
        title="Approve and use minutes"
        visible={pv.dialog === 'approve'}
        onCancel={pv.onCancelDialog}
        onConfirm={pv.onConfirmExport}
      />
      <ConfirmationDialog
        destructive
        cancelLabel="Keep Preview"
        confirmLabel="Discard Preview"
        message="You won't be charged and this preview will be removed."
        title="Discard preview?"
        visible={pv.dialog === 'discard'}
        onCancel={pv.onCancelDialog}
        onConfirm={pv.onConfirmDiscard}
      />

      <BottomSheet visible={pv.shareOpen} onDismiss={pv.onCloseShare}>
        <Text variant="h4">Share to</Text>
        <View style={styles.shareGrid}>
          {SHARE_TARGETS.map((target) => (
            <Pressable
              key={target}
              accessibilityLabel={`Share to ${target}`}
              accessibilityRole="button"
              style={styles.shareItem}
              onPress={() => pv.onShareTo(target)}
            >
              <View style={styles.shareCircle}>
                <Text variant="body">{target.charAt(0)}</Text>
              </View>
              <Text color="textSecondary" variant="caption">
                {target}
              </Text>
            </Pressable>
          ))}
          <Pressable accessibilityLabel="Download to device" accessibilityRole="button" style={styles.shareItem} onPress={() => pv.onShareTo('your device')}>
            <View style={styles.shareCircle}>
              <Icon color="textPrimary" name="download" size="md" />
            </View>
            <Text color="textSecondary" variant="caption">
              Download
            </Text>
          </Pressable>
        </View>
        <Button style={styles.approve} title="Close" variant="ghost" onPress={pv.onCloseShare} />
      </BottomSheet>

      <Toast message={pv.toast.message} type="success" visible={pv.toast.visible} onDismiss={pv.onHideToast} />
    </SafeAreaView>
  );
}

export default PreviewScreen;
