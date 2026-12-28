import type { ChatCharacter } from '@pages/chats/model';

export type CharacterPanelProps = {
  characters: ChatCharacter[];
  generatingId?: string | null;
  disabled?: boolean;
  onTrigger: (id: string) => void;
};
