export type ChatPreviewProps = {
  state?:
    | 'conversation'
    | 'empty'
    | 'generating'
    | 'failed'
    | 'read-only'
    | 'history'
    | 'history-error';
  background?: boolean;
};

export type ChatSceneProps = Required<ChatPreviewProps>;
