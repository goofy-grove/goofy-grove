export type FileChange =
  | { type: 'keep' }
  | { type: 'remove' }
  | { type: 'upload'; file: File };
