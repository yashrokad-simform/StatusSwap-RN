import { type Project } from '../HomeTypes';

/**
 * Props for the ProjectActionsSheet.
 * @property {boolean} visible - whether the sheet is shown.
 * @property {Project} [project] - the target conversion.
 * @property {() => void} onClose - dismiss handler.
 * @property {() => void} onRename - rename action.
 * @property {() => void} onShare - share action.
 * @property {() => void} onDelete - delete action (opens the confirm dialog).
 */
export interface ProjectActionsSheetProps {
  visible: boolean;
  project?: Project;
  onClose: () => void;
  onRename: () => void;
  onShare: () => void;
  onDelete: () => void;
}
