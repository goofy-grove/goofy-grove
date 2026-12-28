export type ChatHistoryStatusProps = {
  isLoading: boolean;
  isError: boolean;
  hasOlder: boolean;
  onLoadOlder: () => void;
  onRetry: () => void;
};
