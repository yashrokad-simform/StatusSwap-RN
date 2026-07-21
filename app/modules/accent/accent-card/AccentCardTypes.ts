/**
 * Props for the AccentCard.
 * @property {string} flag - flag emoji.
 * @property {string} name - accent name.
 * @property {boolean} selected - selected state.
 * @property {() => void} onPress - press handler.
 */
export interface AccentCardProps {
  flag: string;
  name: string;
  selected: boolean;
  onPress: () => void;
}
