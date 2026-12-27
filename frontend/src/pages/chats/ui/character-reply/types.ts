import type { ChatCharacter } from '@pages/chats/model';

export type GenerateCharacterReply = (
  characterId: string,
  signal: AbortSignal,
) => Promise<void>;

export type UseCharacterReplyOptions = {
  characters: ChatCharacter[];
  initialGeneratingCharacterId?: string;
  onGenerate: GenerateCharacterReply;
  onError?: (error: unknown) => void;
};
