import { useCallback, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { DEFAULT_JOB, type JobConfig, type JobSourceKind } from '../shared';

export type SheetKind = 'camera' | 'file' | 'notify' | null;

const LINK_RE = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|vimeo\.com|drive\.google\.com)\//i;

interface UseNewProjectReturn {
  sheet: SheetKind;
  linkOpen: boolean;
  link: string;
  linkValid: boolean | null;
  onPickCard: (source: JobSourceKind, path: 'record' | 'file' | 'link') => void;
  onCloseSheet: () => void;
  onAllow: () => void;
  onFinishSetup: () => void;
  onToggleLink: () => void;
  onChangeLink: (value: string) => void;
  onImportLink: () => void;
}

/**
 * Logic for the New Project entry screen: permission/file/notify sheets, inline
 * public-link validation, and starting a job (→ Accent).
 * @returns {UseNewProjectReturn} state + handlers.
 */
export default function useNewProject(): UseNewProjectReturn {
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [linkOpen, setLinkOpen] = useState<boolean>(false);
  const [link, setLink] = useState<string>('');
  const [linkValid, setLinkValid] = useState<boolean | null>(null);
  const [pendingSource, setPendingSource] = useState<JobSourceKind>('Video');

  const start = useCallback((source: JobSourceKind, sourceLabel: string): void => {
    const job: JobConfig = { ...DEFAULT_JOB, source, sourceLabel };
    navigateWithParam(ROUTES.Accent, { job });
  }, []);

  const onPickCard = useCallback((source: JobSourceKind, path: 'record' | 'file' | 'link'): void => {
    setPendingSource(source);
    if (path === 'record') {
      setSheet('camera');
    } else if (path === 'file') {
      setSheet('file');
    } else {
      setLinkOpen(true);
    }
  }, []);

  const onCloseSheet = useCallback((): void => setSheet(null), []);
  const onAllow = useCallback((): void => setSheet('notify'), []);
  const onFinishSetup = useCallback((): void => {
    setSheet(null);
    start(pendingSource, pendingSource === 'Audio' ? 'Recording' : 'Uploaded Video');
  }, [pendingSource, start]);

  const onToggleLink = useCallback((): void => setLinkOpen((prev) => !prev), []);
  const onChangeLink = useCallback((value: string): void => {
    setLink(value);
    setLinkValid(value.trim() === '' ? null : LINK_RE.test(value.trim()));
  }, []);
  const onImportLink = useCallback((): void => {
    if (linkValid) {
      start('Video', 'Public link');
    }
  }, [linkValid, start]);

  return {
    sheet, linkOpen, link, linkValid,
    onPickCard, onCloseSheet, onAllow, onFinishSetup, onToggleLink, onChangeLink, onImportLink
  };
}
