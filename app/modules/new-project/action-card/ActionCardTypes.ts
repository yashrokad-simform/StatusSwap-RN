import { type ColorToken } from '../../../theme';
import { type IconName } from '../../../components';

/**
 * Props for the ActionCard.
 * @property {string} title - card title.
 * @property {string} helper - helper line.
 * @property {IconName} icon - leading glyph.
 * @property {ColorToken} color - icon color token.
 * @property {() => void} onPress - press handler.
 */
export interface ActionCardProps {
  title: string;
  helper: string;
  icon: IconName;
  color: ColorToken;
  onPress: () => void;
}
