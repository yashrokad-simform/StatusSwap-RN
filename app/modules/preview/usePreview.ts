import { useRoute } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { DEFAULT_JOB, type JobConfig } from '../shared';

export type PreviewDialog = 'approve' | 'discard' | null;

interface ToastState {
  visible: boolean;
  message: string;
}

interface UsePreviewReturn {
  job: JobConfig;
  wipe: number;
  playing: boolean;
  dialog: PreviewDialog;
  shareOpen: boolean;
  toast: ToastState;
  onWipe: (value: number) => void;
  onTogglePlay: () => void;
  onApprove: () => void;
  onConfirmExport: () => void;
  onDiscard: () => void;
  onConfirmDiscard: () => void;
  onCancelDialog: () => void;
  onAdjust: () => void;
  onShareTo: (platform: string) => void;
  onCloseShare: () => void;
  onHideToast: () => void;
}

/**
 * Logic for the Preview & Approval screen: before/after wipe, playback, the
 * approve (minute-deduction) and discard confirmations, the share sheet, and
 * routing back to Accent (adjust) / Home (discard) / Library (after export).
 * @returns {UsePreviewReturn} state + handlers.
 */
export default function usePreview(): UsePreviewReturn {
  const route = useRoute();
  const job = (route.params as { job?: JobConfig } | undefined)?.job ?? DEFAULT_JOB;

  const [wipe, setWipe] = useState<number>(50);
  const [playing, setPlaying] = useState<boolean>(false);
  const [dialog, setDialog] = useState<PreviewDialog>(null);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false });

  const onWipe = useCallback((value: number): void => setWipe(value), []);
  const onTogglePlay = useCallback((): void => setPlaying((prev) => !prev), []);
  const onApprove = useCallback((): void => setDialog('approve'), []);
  const onDiscard = useCallback((): void => setDialog('discard'), []);
  const onCancelDialog = useCallback((): void => setDialog(null), []);

  const onConfirmExport = useCallback((): void => {
    setDialog(null);
    // TODO(api): dispatch the export/deduct-minutes thunk here.
    setToast({ message: 'Export started', visible: true });
    setShareOpen(true);
  }, []);

  const onConfirmDiscard = useCallback((): void => {
    setDialog(null);
    navigateWithParam(ROUTES.Home);
  }, []);

  const onAdjust = useCallback((): void => navigateWithParam(ROUTES.Accent, { job }), [job]);
  const onShareTo = useCallback((platform: string): void => setToast({ message: `Shared to ${platform}`, visible: true }), []);
  const onCloseShare = useCallback((): void => {
    setShareOpen(false);
    navigateWithParam(ROUTES.Library);
  }, []);
  const onHideToast = useCallback((): void => setToast((prev) => ({ ...prev, visible: false })), []);

  return {
    dialog, job, onAdjust, onApprove, onCancelDialog, onCloseShare, onConfirmDiscard,
    onConfirmExport, onDiscard, onHideToast, onShareTo, onTogglePlay, onWipe, playing, shareOpen, toast, wipe
  };
}
