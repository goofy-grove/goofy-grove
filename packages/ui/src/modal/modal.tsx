import { useRef, type FC } from 'react';
import { createPortal } from 'react-dom';

import { useHotkey } from '../hotkeys';

import type { ModalProps } from './types';

import './styles.scss';

export const Modal: FC<ModalProps> = ({
  isOpen,
  title,
  children,
  className,
  onClose,
  onEscape,
  fullscreen,
  bodyLayout = 'default',
}) => {
  const root = useRef<HTMLDivElement>(null);
  const dismiss = onEscape ?? onClose;

  useHotkey(
    'modal.close',
    () => {
      // NOTE: Portals are painted in DOM order. Only the top dialog handles Escape
      if (root.current?.matches(':not(:has(~ .modal))')) {
        dismiss?.();
      }
    },
    { enabled: isOpen && !!dismiss },
  );

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      ref={root}
      className={fullscreen ? 'modal modal--fullscreen' : 'modal'}
    >
      <div className="modal__backdrop" onClick={onClose} />

      <div
        className={`modal__dialog ${className ?? ''}`}
        role="dialog"
        aria-modal="true"
      >
        {title}

        <div
          className={
            bodyLayout === 'custom'
              ? 'modal__body modal__body--custom'
              : 'modal__body'
          }
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};
