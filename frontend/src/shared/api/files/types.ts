export const FILE_SCOPES = {
  PERSONA_AVATAR: 'persona_avatar',
  CHARACTER_AVATAR: 'character_avatar',
  CHAT_AVATAR: 'chat_avatar',
  USER_AVATAR: 'user_avatar',
} as const;

export type FileScope = (typeof FILE_SCOPES)[keyof typeof FILE_SCOPES];
