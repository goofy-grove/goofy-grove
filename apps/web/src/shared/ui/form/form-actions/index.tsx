import { Alert, Button, IconLoader } from '@goofy-grove/ui';
import { IconCheck } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import type { FormActionsProps } from './types';

import './styles.scss';

export const FormActions = ({
  formId,
  errorMessage,
  onCancel,
  isPending,
  isSubmitDisabled,
  submitLabel,
}: FormActionsProps) => {
  const { t } = useTranslation();

  return (
    <div className="form-actions">
      {errorMessage && (
        <div className="form-actions__error" role="alert">
          <Alert type="error" message={errorMessage} />
        </div>
      )}

      {!formId && (
        <span className="form-actions__save-note">{t('forms.save_hint')}</span>
      )}

      <div className="form-actions__actions">
        {onCancel && (
          <Button variant="ghost" disabled={isPending} onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        )}

        <Button
          type="submit"
          form={formId}
          disabled={isPending || isSubmitDisabled}
          leftIcon={
            isPending ? <IconLoader isAnimated /> : <IconCheck size={18} />
          }
        >
          {isPending ? t('forms.saving') : submitLabel}
        </Button>
      </div>
    </div>
  );
};
