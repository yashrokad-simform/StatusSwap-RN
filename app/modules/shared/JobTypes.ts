import { type IconName } from '../../components';

/** How a job was created (locked MVP input modes). */
export type JobSourceKind = 'Video' | 'Audio';

/** The three supported target accents. */
export interface AccentOption {
  id: string;
  name: string;
  flag: string;
}

export const ACCENTS: AccentOption[] = [
  { flag: '🇺🇸', id: 'us', name: 'US Professional' },
  { flag: '🇬🇧', id: 'uk', name: 'UK Executive' },
  { flag: '🇦🇺', id: 'au', name: 'Australian Neutral' }
];

/** The job config accumulated across New Project → Accent → Processing → Preview. */
export interface JobConfig {
  title: string;
  source: JobSourceKind;
  sourceLabel: string;
  length: string;
  accentId?: string;
  accentName?: string;
  gender: 'Male' | 'Female';
  softening: number;
  noise: number;
  quality: '1080p' | '4K';
}

/** A default job used when a screen is opened directly (deep link / re-run). */
export const DEFAULT_JOB: JobConfig = {
  gender: 'Female',
  length: '1m 52s',
  noise: 4,
  quality: '1080p',
  softening: 3,
  source: 'Video',
  sourceLabel: 'Uploaded Video',
  title: 'Client Pitch Intro'
};

export const KIND_ICON: Record<JobSourceKind, IconName> = { Audio: 'mic', Video: 'video' };
