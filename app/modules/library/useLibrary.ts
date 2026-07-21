import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ROUTES } from '../../constants';
import { navigateWithParam } from '../../utils';
import { DEFAULT_JOB, type JobConfig, type JobSourceKind } from '../shared';

export type LibraryStatus = 'Ready to Review' | 'Processing' | 'Exported';
export type LibrarySheet = 'sort' | 'menu' | null;

export interface LibraryProject {
  id: string;
  title: string;
  source: JobSourceKind;
  accent: string;
  length: string;
  status: LibraryStatus;
  fresh?: boolean;
}

interface ToastState {
  visible: boolean;
  message: string;
}

const SEED: LibraryProject[] = [
  { accent: 'US Professional', fresh: true, id: '1', length: '1m 52s', source: 'Video', status: 'Ready to Review', title: 'Client Pitch Intro' },
  { accent: 'UK Executive', id: '2', length: '2m 08s', source: 'Video', status: 'Exported', title: 'Course Lesson 01' },
  { accent: 'Australian Neutral', id: '3', length: '0m 44s', source: 'Audio', status: 'Processing', title: 'Product Demo Voice-Over' }
];
const LOAD_DELAY = 700;

const toJob = (row: LibraryProject): JobConfig => ({
  ...DEFAULT_JOB,
  accentName: row.accent,
  length: row.length,
  source: row.source,
  sourceLabel: row.source === 'Audio' ? 'Recording' : 'Uploaded Video',
  title: row.title
});

interface UseLibraryReturn {
  loading: boolean;
  search: string;
  filter: string;
  projects: LibraryProject[];
  filtered: LibraryProject[];
  sheet: LibrarySheet;
  activeProject?: LibraryProject;
  deleteTarget?: LibraryProject;
  isDeleteVisible: boolean;
  toast: ToastState;
  onSearch: (value: string) => void;
  onClearSearch: () => void;
  onFilter: (value: string) => void;
  onOpenSort: () => void;
  onCloseSheet: () => void;
  onOpenMenu: (id: string) => void;
  onOpen: (row: LibraryProject) => void;
  onRerun: () => void;
  onSimpleAction: (message: string) => void;
  onDeleteFromMenu: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
  onHideToast: () => void;
}

/**
 * Logic for the Project Library: simulated initial load (skeletons), live search
 * + filter, row open/re-run, the overflow menu, and delete-with-confirmation.
 * @returns {UseLibraryReturn} state + handlers.
 */
export default function useLibrary(): UseLibraryReturn {
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [filter, setFilter] = useState<string>('All');
  const [projects, setProjects] = useState<LibraryProject[]>([]);
  const [sheet, setSheet] = useState<LibrarySheet>(null);
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [deleteId, setDeleteId] = useState<string | undefined>(undefined);
  const [isDeleteVisible, setIsDeleteVisible] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false });
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    isMountedRef.current = true;
    // TODO(api): fetch the library via a thunk; clear loading in the settled handler.
    const timer = setTimeout(() => {
      if (isMountedRef.current) {
        setProjects(SEED);
        setLoading(false);
      }
    }, LOAD_DELAY);

    return () => {
      isMountedRef.current = false;
      clearTimeout(timer);
    };
  }, []);

  const filtered = useMemo<LibraryProject[]>(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((row) => {
      if (filter === 'Audio' || filter === 'Video') {
        if (row.source !== filter) {
          return false;
        }
      }
      if (filter === 'Ready' && row.status !== 'Ready to Review') {
        return false;
      }
      if (filter === 'Processing' && row.status !== 'Processing') {
        return false;
      }
      if (filter === 'Link') {
        return false;
      }
      return query === '' || row.title.toLowerCase().includes(query);
    });
  }, [filter, projects, search]);

  const onSearch = useCallback((value: string): void => setSearch(value), []);
  const onClearSearch = useCallback((): void => setSearch(''), []);
  const onFilter = useCallback((value: string): void => setFilter(value), []);
  const onOpenSort = useCallback((): void => setSheet('sort'), []);
  const onCloseSheet = useCallback((): void => setSheet(null), []);
  const onOpenMenu = useCallback((id: string): void => {
    setActiveId(id);
    setSheet('menu');
  }, []);

  const showToast = useCallback((message: string): void => setToast({ message, visible: true }), []);

  const onOpen = useCallback((row: LibraryProject): void => {
    if (row.status === 'Processing') {
      navigateWithParam(ROUTES.Processing, { job: toJob(row) });
    } else {
      navigateWithParam(ROUTES.Preview, { job: toJob(row) });
    }
  }, []);

  const activeProject = useMemo(() => projects.find((row) => row.id === activeId), [activeId, projects]);
  const deleteTarget = useMemo(() => projects.find((row) => row.id === deleteId), [deleteId, projects]);

  const onRerun = useCallback((): void => {
    setSheet(null);
    if (activeProject) {
      navigateWithParam(ROUTES.Accent, { job: toJob(activeProject) });
    }
  }, [activeProject]);

  const onSimpleAction = useCallback((message: string): void => {
    setSheet(null);
    showToast(message);
  }, [showToast]);

  const onDeleteFromMenu = useCallback((): void => {
    setSheet(null);
    setDeleteId(activeId);
    setIsDeleteVisible(true);
  }, [activeId]);

  const onConfirmDelete = useCallback((): void => {
    setProjects((previous) => previous.filter((row) => row.id !== deleteId));
    setIsDeleteVisible(false);
    setDeleteId(undefined);
    showToast('Project deleted');
  }, [deleteId, showToast]);

  const onCancelDelete = useCallback((): void => {
    setIsDeleteVisible(false);
    setDeleteId(undefined);
  }, []);

  const onHideToast = useCallback((): void => setToast((prev) => ({ ...prev, visible: false })), []);

  return {
    activeProject, deleteTarget, filter, filtered, isDeleteVisible, loading, onCancelDelete, onClearSearch,
    onCloseSheet, onConfirmDelete, onDeleteFromMenu, onFilter, onHideToast, onOpen, onOpenMenu, onOpenSort,
    onRerun, onSearch, onSimpleAction, projects, search, sheet, toast
  };
}
