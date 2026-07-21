import { useRoute } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { ACCENTS, DEFAULT_JOB, type JobConfig } from '../shared';

interface UseAccentReturn {
  job: JobConfig;
  accentId?: string;
  gender: 'Male' | 'Female';
  softening: number;
  noise: number;
  canContinue: boolean;
  onPickAccent: (id: string) => void;
  onGender: (value: string) => void;
  onSoftening: (value: number) => void;
  onNoise: (value: number) => void;
  onContinue: () => void;
  onCancel: () => void;
}

/**
 * Logic for the Target Accent & Controls screen. Reads the in-flight job from
 * route params, tracks accent/gender/slider selections, and continues to
 * Processing (or cancels to Home).
 * @returns {UseAccentReturn} state + handlers.
 */
export default function useAccent(): UseAccentReturn {
  const route = useRoute();
  const job = (route.params as { job?: JobConfig } | undefined)?.job ?? DEFAULT_JOB;

  const [accentId, setAccentId] = useState<string | undefined>(job.accentId);
  const [gender, setGender] = useState<'Male' | 'Female'>(job.gender);
  const [softening, setSoftening] = useState<number>(job.softening);
  const [noise, setNoise] = useState<number>(job.noise);

  const onPickAccent = useCallback((id: string): void => setAccentId(id), []);
  const onGender = useCallback((value: string): void => setGender(value === 'Male' ? 'Male' : 'Female'), []);
  const onSoftening = useCallback((value: number): void => setSoftening(value), []);
  const onNoise = useCallback((value: number): void => setNoise(value), []);

  const onContinue = useCallback((): void => {
    if (!accentId) {
      return;
    }
    const accent = ACCENTS.find((item) => item.id === accentId);
    const next: JobConfig = { ...job, accentId, accentName: accent?.name, gender, noise, softening };
    navigateWithParam(ROUTES.Processing, { job: next });
  }, [accentId, gender, job, noise, softening]);

  const onCancel = useCallback((): void => navigateWithParam(ROUTES.Home), []);

  return {
    accentId, canContinue: Boolean(accentId), gender, job, noise, softening,
    onCancel, onContinue, onGender, onNoise, onPickAccent, onSoftening
  };
}
