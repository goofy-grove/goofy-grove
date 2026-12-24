export type AvatarChange =
  | { type: 'keep' }
  | { type: 'remove' }
  | { type: 'upload'; file: File };
