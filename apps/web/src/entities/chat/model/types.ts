import type { ChatSettingsSchema } from './schema';
import type { z } from 'zod';

export type ChatSettingsTarget = z.infer<typeof ChatSettingsSchema>;

export type ChatMenuTarget = {
  uid: string;
  title: string;
  avatarUid?: string | null;
  imageUrl?: string;
  lastMessage?: { author: string | null; text: string };
};

export type MessageNode = {
  type?: string;
  text?: string;
  content?: MessageNode[];
};
