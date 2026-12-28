import type { CSSProperties, ReactNode } from 'react';

export type ChatSurfaceProps = {
  backgroundUrl?: string;
  children: ReactNode;
};

export type ChatSurfaceStyle = CSSProperties & {
  '--chat-surface-image'?: string;
};
