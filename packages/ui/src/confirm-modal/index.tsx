import { type FC } from 'react';

import { Alert } from '../alert';
import { Button } from '../button';
import { IconLoader } from '../icon-loader';
import { Modal } from '../modal';
import { Text } from '../text';

import './styles.scss';
import type { ConfirmModalProps } from './types';

export const ConfirmModal: FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  children,
  confirmLabel,
  cancelLabel,
  confirmColor = 'error',
  isPending = false,
  errorMessage,
  onConfirm,
  onCancel,
}) => (
  <Modal
    isOpen={isOpen}
    title={
      <Text tag="h3" className="confirm-modal__title">
        {title ?? message}
      </Text>
    }
    onClose={isPending ? undefined : onCancel}
  >
    <div className="confirm-modal">
      {children && <div className="confirm-modal__context">{children}</div>}

      {title ? (
        <Text className="confirm-modal__message" variant="secondary">
          {message}
        </Text>
      ) : null}

      {errorMessage && <Alert type="error" message={errorMessage} />}

      <div className="confirm-modal__actions">
        <Button variant="ghost" disabled={isPending} onClick={onCancel}>
          {cancelLabel}
        </Button>

        <Button
          color={confirmColor}
          disabled={isPending}
          leftIcon={isPending && <IconLoader isAnimated />}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  </Modal>
);
