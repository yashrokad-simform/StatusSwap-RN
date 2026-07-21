import { useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { DEFAULT_JOB, type JobConfig } from '../shared';

export type ProcessingMode = 'running' | 'offline' | 'retry' | 'severe';

const STEPS_VIDEO = ['Preparing media', 'Noise cleanup', 'Accent conversion', 'Lip-sync alignment', 'Final render'];
const STEPS_AUDIO = ['Preparing media', 'Noise cleanup', 'Accent conversion', 'Final render'];
const TICK_MS = 420;
const STEP = 0.06;

interface UseProcessingReturn {
  job: JobConfig;
  pct: number;
  mode: ProcessingMode;
  notify: boolean;
  steps: string[];
  eta: string;
  currentStep: number;
  onToggleNotify: (value: boolean) => void;
  onRetry: () => void;
  onDismissOffline: () => void;
}

/**
 * Logic for the Processing screen: a simulated async progress run that
 * auto-advances to Preview on completion. Timers are ref-tracked and cleared on
 * unmount. `mode` models the offline/retry/severe states surfaced by real
 * events in the API phase.
 * @returns {UseProcessingReturn} state + handlers.
 */
export default function useProcessing(): UseProcessingReturn {
  const route = useRoute();
  const job = (route.params as { job?: JobConfig } | undefined)?.job ?? DEFAULT_JOB;

  const isVideo = job.source === 'Video';
  const steps = isVideo ? STEPS_VIDEO : STEPS_AUDIO;
  const eta = isVideo ? '2m 40s' : '0m 55s';

  const [pct, setPct] = useState<number>(0);
  const [mode, setMode] = useState<ProcessingMode>('running');
  const [notify, setNotify] = useState<boolean>(true);
  const isMountedRef = useRef<boolean>(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback((): void => {
    setMode('running');
    setPct(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    // TODO(api): replace this simulation with real job-progress events.
    timerRef.current = setInterval(() => {
      setPct((previous) => {
        const next = Math.min(1, previous + STEP);
        if (next >= 1 && timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        return next;
      });
    }, TICK_MS);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    run();

    return () => {
      isMountedRef.current = false;
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [run]);

  useEffect(() => {
    if (pct < 1) {
      return undefined;
    }
    const timer = setTimeout(() => {
      if (isMountedRef.current) {
        navigateWithParam(ROUTES.Preview, { job });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [job, pct]);

  const onToggleNotify = useCallback((value: boolean): void => setNotify(value), []);
  const onRetry = useCallback((): void => run(), [run]);
  const onDismissOffline = useCallback((): void => setMode('running'), []);

  const currentStep = Math.min(steps.length - 1, Math.floor(pct * steps.length));

  return { currentStep, eta, job, mode, notify, onDismissOffline, onRetry, onToggleNotify, pct, steps };
}
