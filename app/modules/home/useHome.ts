import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { HomeStrings } from './HomeStrings';
import {
  ConversionStatus,
  type DashboardStatus,
  type DashboardUser,
  type HomeHookReturnType,
  type Project,
  type ToastState,
  type UsageSummary
} from './HomeTypes';

const LOAD_DELAY = 800;
const REFRESH_DELAY = 1000;
const HIDDEN_TOAST: ToastState = { message: '', type: 'info', visible: false };

// TODO(api): the following mock data is replaced by the projects/usage slice in
// the API-integration phase (selectors + thunks). Shapes match HomeTypes.
const MOCK_USER: DashboardUser = { name: 'Alex Morgan', unreadCount: 3 };
const MOCK_USAGE: UsageSummary = { audioMinutes: 128, planMinutes: 300, usedMinutes: 192, videoMinutes: 64 };
const MOCK_PROJECTS: Project[] = [
  { durationLabel: '0:45', id: 'p1', kind: 'video', status: ConversionStatus.Ready, title: 'Launch teaser', updatedLabel: '2h ago' },
  { durationLabel: '1:20', id: 'p2', kind: 'audio', status: ConversionStatus.Processing, title: 'Podcast intro', updatedLabel: '5h ago' },
  { durationLabel: '0:30', id: 'p3', kind: 'video', status: ConversionStatus.Exported, title: 'Weekend recap', updatedLabel: 'Yesterday' },
  { durationLabel: '0:12', id: 'p4', kind: 'audio', status: ConversionStatus.Failed, title: 'Voice note', updatedLabel: '2 days ago' }
];

/**
 * Resolves a time-of-day greeting.
 * @returns {string} the greeting string.
 */
const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return HomeStrings.greetingMorning;
  }
  if (hour < 18) {
    return HomeStrings.greetingAfternoon;
  }
  return HomeStrings.greetingEvening;
};

/**
 * Dashboard state + handlers. Currently backed by mock data with clearly marked
 * seams (TODO(api)/TODO(nav)) so the API-integration phase can drop in redux
 * thunks/selectors and real navigation without touching the UI. All timers are
 * tracked in refs and cleared on unmount, and deferred state updates are guarded
 * so nothing runs after the screen is gone.
 * @returns {HomeHookReturnType} dashboard state and handlers.
 */
export default function useHome(): HomeHookReturnType {
  const [status, setStatus] = useState<DashboardStatus>('loading');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [activeTab] = useState<string>('home');
  const [toast, setToast] = useState<ToastState>(HIDDEN_TOAST);
  const [activeProjectId, setActiveProjectId] = useState<string | undefined>(undefined);
  const [isActionsVisible, setIsActionsVisible] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<string | undefined>(undefined);
  const [isDeleteVisible, setIsDeleteVisible] = useState<boolean>(false);

  const isMountedRef = useRef<boolean>(true);
  const loadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, type: ToastState['type'] = 'info'): void => {
    setToast({ message, type, visible: true });
  }, []);

  const onHideToast = useCallback((): void => setToast(HIDDEN_TOAST), []);

  // TODO(api): replace with dispatch(ProjectActions.fetchProjects()) and derive
  // status/projects from selectors; map rejected -> 'error' / offline -> 'offline'.
  const load = useCallback((): void => {
    setStatus('loading');
    if (loadTimerRef.current) {
      clearTimeout(loadTimerRef.current);
    }
    loadTimerRef.current = setTimeout(() => {
      if (!isMountedRef.current) {
        return;
      }
      setProjects(MOCK_PROJECTS);
      setStatus(MOCK_PROJECTS.length > 0 ? 'ready' : 'empty');
    }, LOAD_DELAY);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    load();

    return () => {
      isMountedRef.current = false;
      if (loadTimerRef.current) {
        clearTimeout(loadTimerRef.current);
      }
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
    };
  }, [load]);

  // Flip to the empty state once the last project is removed.
  useEffect(() => {
    if (status === 'ready' && projects.length === 0) {
      setStatus('empty');
    }
  }, [projects, status]);

  const onRetry = useCallback((): void => {
    load();
  }, [load]);

  const onRefresh = useCallback((): void => {
    setIsRefreshing(true);
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
    }
    // TODO(api): re-fetch via thunk; clear refreshing in the settled handler.
    refreshTimerRef.current = setTimeout(() => {
      if (!isMountedRef.current) {
        return;
      }
      setProjects(MOCK_PROJECTS);
      setStatus(MOCK_PROJECTS.length > 0 ? 'ready' : 'empty');
      setIsRefreshing(false);
    }, REFRESH_DELAY);
  }, []);

  const onNewConversion = useCallback((): void => {
    // TODO(nav): navigate to the Create/Conversion flow once that feature exists.
    showToast(HomeStrings.toastComingSoon, 'info');
  }, [showToast]);

  const onTabPress = useCallback(
    (key: string): void => {
      if (key === 'home') {
        return;
      }
      if (key === 'create') {
        onNewConversion();
        return;
      }
      // TODO(nav): route to the sibling tab screens once those features exist.
      showToast(HomeStrings.toastComingSoon, 'info');
    },
    [onNewConversion, showToast]
  );

  const onOpenProject = useCallback((id: string): void => {
    // TODO(nav): swap Details for the conversion detail/editor screen when built.
    navigateWithParam(ROUTES.Details, { id });
  }, []);

  const onOpenActions = useCallback((id: string): void => {
    setActiveProjectId(id);
    setIsActionsVisible(true);
  }, []);

  const onCloseActions = useCallback((): void => setIsActionsVisible(false), []);

  const onRenameProject = useCallback((): void => {
    setIsActionsVisible(false);
    showToast(HomeStrings.toastComingSoon, 'info');
  }, [showToast]);

  const onShareProject = useCallback((): void => {
    setIsActionsVisible(false);
    showToast(HomeStrings.toastComingSoon, 'info');
  }, [showToast]);

  const onDeleteFromActions = useCallback((): void => {
    setIsActionsVisible(false);
    setDeleteId(activeProjectId);
    setIsDeleteVisible(true);
  }, [activeProjectId]);

  const onConfirmDelete = useCallback((): void => {
    setProjects((previous) => previous.filter((project) => project.id !== deleteId));
    setIsDeleteVisible(false);
    setDeleteId(undefined);
    // TODO(api): dispatch a delete thunk and reconcile on success/failure.
    showToast(HomeStrings.toastDeleted, 'success');
  }, [deleteId, showToast]);

  const onCancelDelete = useCallback((): void => {
    setIsDeleteVisible(false);
    setDeleteId(undefined);
  }, []);

  const onOpenNotifications = useCallback((): void => {
    // TODO(nav): open the notifications screen when built.
    showToast(HomeStrings.toastComingSoon, 'info');
  }, [showToast]);

  const onOpenProfile = useCallback((): void => {
    // TODO(nav): open the profile screen when built.
    showToast(HomeStrings.toastComingSoon, 'info');
  }, [showToast]);

  const activeProject = useMemo<Project | undefined>(
    () => projects.find((project) => project.id === activeProjectId),
    [activeProjectId, projects]
  );

  const deleteTarget = useMemo<Project | undefined>(
    () => projects.find((project) => project.id === deleteId),
    [deleteId, projects]
  );

  const greeting = useMemo<string>(() => getGreeting(), []);

  return {
    activeProject,
    activeTab,
    deleteTarget,
    greeting,
    isActionsVisible,
    isDeleteVisible,
    isRefreshing,
    onCancelDelete,
    onCloseActions,
    onConfirmDelete,
    onDeleteFromActions,
    onHideToast,
    onNewConversion,
    onOpenActions,
    onOpenNotifications,
    onOpenProfile,
    onOpenProject,
    onRefresh,
    onRenameProject,
    onRetry,
    onShareProject,
    onTabPress,
    projects,
    status,
    toast,
    usage: MOCK_USAGE,
    user: MOCK_USER
  };
}
