import React, { type ReactElement } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNavigation, Button, Card, Header, Icon, ProgressRing, Switch, Text } from '../../components';
import { useTheme } from '../../hooks';
import styleSheet from './ProcessingStyles';
import useProcessing from './useProcessing';
import { APP_TABS, handleTabPress } from '../shared';

/**
 * Processing / Job Progress — a calm async progress experience with a ring, a
 * per-stage checklist, a notify switch, and resilient status states.
 * @returns {ReactElement} A React Element.
 */
function ProcessingScreen(): ReactElement {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const p = useProcessing();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="Processing Your Project" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card variant="hero">
          <View style={styles.hero}>
            <ProgressRing holeColor="elevated" size={120} value={p.mode === 'severe' ? p.currentStep / p.steps.length : p.pct}>
              <Text variant="h3">{Math.round(p.pct * 100)}%</Text>
            </ProgressRing>
            <Text variant="body">
              {p.job.title} – {p.job.accentName ?? 'US Professional'}
            </Text>
            <Text color="textSecondary" variant="bodySmall">
              Estimated time: {p.eta}
            </Text>
          </View>
        </Card>

        {p.mode === 'offline' ? (
          <Card>
            <View style={styles.statusRow}>
              <Icon color="error" name="wifi-off" size="md" />
              <View style={styles.statusText}>
                <Text variant="body">Connection lost</Text>
                <Text color="textSecondary" style={styles.statusBody} variant="bodySmall">
                  Processing continues securely in the background
                </Text>
                <View style={styles.statusActions}>
                  <Button size="small" title="OK" variant="secondary" onPress={p.onDismissOffline} />
                </View>
              </View>
            </View>
          </Card>
        ) : null}

        {p.mode === 'retry' ? (
          <Card>
            <View style={styles.statusRow}>
              <Icon color="accent" name="refresh-cw" size="md" />
              <View style={styles.statusText}>
                <Text variant="body">Processing paused</Text>
                <Text color="textSecondary" style={styles.statusBody} variant="bodySmall">
                  We're retrying your project automatically. No action needed right now.
                </Text>
              </View>
            </View>
          </Card>
        ) : null}

        {p.mode === 'severe' ? (
          <Card>
            <View style={styles.statusRow}>
              <Icon color="error" name="alert-triangle" size="md" />
              <View style={styles.statusText}>
                <Text variant="body">We hit an issue processing this project</Text>
                <View style={styles.statusActions}>
                  <Button size="small" title="Retry Job" onPress={p.onRetry} />
                  <Button size="small" title="Contact Support" variant="secondary" onPress={p.onRetry} />
                </View>
              </View>
            </View>
          </Card>
        ) : null}

        <Card>
          {p.steps.map((label, index) => {
            const done = index < p.currentStep || p.pct >= 1;
            const current = index === p.currentStep && p.pct < 1 && p.mode !== 'severe';

            return (
              <View key={label} style={styles.step}>
                <View style={[styles.stepBadge, done && styles.stepBadgeDone, current && styles.stepBadgeCur]}>
                  {done ? (
                    <Icon color="background" name="check" size="sm" />
                  ) : (
                    <Text color={current ? 'primary' : 'textSecondary'} variant="label">
                      {index + 1}
                    </Text>
                  )}
                </View>
                <Text color={done || current ? 'textPrimary' : 'textSecondary'} variant="bodyMedium">
                  {label}
                </Text>
              </View>
            );
          })}
        </Card>

        <Card variant="outlined">
          <View style={styles.notifyRow}>
            <Text variant="body">Notify me when done</Text>
            <Switch accessibilityLabel="Notify me when done" value={p.notify} onValueChange={p.onToggleNotify} />
          </View>
        </Card>

        <Card variant="outlined">
          <View style={styles.infoRow}>
            <Icon color="accent" name="shield" size="sm" />
            <Text color="textSecondary" style={styles.infoText} variant="bodySmall">
              You can leave the app. Your project will keep processing. Your media stays private while processing.
            </Text>
          </View>
        </Card>

        <Text color="textSecondary" style={styles.footer} variant="bodySmall">
          Your job is saved in Library
        </Text>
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

export default ProcessingScreen;
