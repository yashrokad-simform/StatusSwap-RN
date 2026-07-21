import { type Project } from '../HomeTypes';

/**
 * Props for the ProjectRow.
 * @property {Project} project - the conversion to render.
 * @property {(id: string) => void} onOpen - open the conversion.
 * @property {(id: string) => void} onOpenActions - open the quick-actions sheet.
 */
export interface ProjectRowProps {
  project: Project;
  onOpen: (id: string) => void;
  onOpenActions: (id: string) => void;
}
