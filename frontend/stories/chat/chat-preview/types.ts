export type ChatPreviewProps = {
  state?:
    | 'conversation'
    | 'empty'
    | 'generating'
    | 'read-only'
    | 'history'
    | 'history-error';
  background?: boolean;
};

export type ChatSceneProps = Required<ChatPreviewProps>;
