import { type ImageSourcePropType } from 'react-native';

/** Lifecycle status of a single conversion. */
export enum ConversionStatus {
  Processing = 'processing',
  Ready = 'ready',
  Exported = 'exported',
  Failed = 'failed'
}

/** Whether a conversion targets audio or video output. */
export type ConversionKind = 'audio' | 'video';

/** The dashboard's async view state. */
export type DashboardStatus = 'loading' | 'ready' | 'empty' | 'error' | 'offline';

/** A recent conversion shown in the dashboard list. */
export interface Project {
  id: string;
  title: string;
  kind: ConversionKind;
  status: ConversionStatus;
  durationLabel: string;
  updatedLabel: string;
  thumbnail?: ImageSourcePropType;
}

/** Monthly usage figures shown in the summary cards + ring. */
export interface UsageSummary {
  audioMinutes: number;
  videoMinutes: number;
  planMinutes: number;
  usedMinutes: number;
}

/** The signed-in user surfaced in the header. */
export interface DashboardUser {
  name: string;
  avatar?: ImageSourcePropType;
  unreadCount: number;
}

/** Transient toast state driven by the hook. */
export interface ToastState {
  visible: boolean;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

/** The full contract returned by useHome and consumed by HomeScreen. */
export interface HomeHookReturnType {
  status: DashboardStatus;
  isRefreshing: boolean;
  user: DashboardUser;
  usage: UsageSummary;
  projects: Project[];
  greeting: string;
  toast: ToastState;
  activeTab: string;
  activeProject?: Project;
  isActionsVisible: boolean;
  deleteTarget?: Project;
  isDeleteVisible: boolean;
  onRefresh: () => void;
  onRetry: () => void;
  onNewConversion: () => void;
  onTabPress: (key: string) => void;
  onOpenProject: (id: string) => void;
  onOpenActions: (id: string) => void;
  onCloseActions: () => void;
  onRenameProject: () => void;
  onShareProject: () => void;
  onDeleteFromActions: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
  onHideToast: () => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
}
