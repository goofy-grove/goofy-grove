export type FormActionsProps = {
  formId?: string;
  isPending?: boolean;
  isSubmitDisabled?: boolean;
  errorMessage?: string;
  submitLabel?: string;
  onCancel?: () => void;
};
