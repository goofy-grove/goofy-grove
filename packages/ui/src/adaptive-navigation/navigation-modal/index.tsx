import { IconArrowLeft, IconX } from '@tabler/icons-react';

import { Button } from '../../button';
import { Modal } from '../../modal';

import type { AdaptiveNavigationProps } from '../types';
import type { FC } from 'react';

import './styles.scss';

export const NavigationModal: FC<AdaptiveNavigationProps> = ({
  layout,
  isOpen,
  title,
  subtitle,
  navigation,
  navigationFooter,
  screen,
  onBack,
  onClose,
}) => {
  const isSingleLayout = layout === 'single';
  const footerAction = isSingleLayout ? screen.action : undefined;
  const arrow = <IconArrowLeft size={18} />;

  return (
    <Modal
      isOpen={isOpen}
      bodyLayout="custom"
      className={[
        'navigation-modal',
        isSingleLayout && 'navigation-modal--single',
      ]
        .filter(Boolean)
        .join(' ')}
      title={
        <header className="navigation-modal__header">
          {isSingleLayout && onBack && (
            <Button variant="ghost" leftIcon={arrow} onClick={onBack} />
          )}
          <div className="navigation-modal__heading">
            <h2>{isSingleLayout && onBack ? screen.title : title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <Button
            variant="ghost"
            leftIcon={<IconX size={18} />}
            onClick={onClose}
          />
        </header>
      }
      onClose={onClose}
      onEscape={onBack ?? onClose}
    >
      <div className="navigation-modal__layout">
        {!isSingleLayout && (
          <div className="navigation-modal__sidebar scrollbar">
            {navigation}
            {navigationFooter && (
              <div className="navigation-modal__nav-footer">
                {navigationFooter}
              </div>
            )}
          </div>
        )}
        <section key={screen.key} className="navigation-modal__screen">
          <div className="navigation-modal__scroll scrollbar">
            {!isSingleLayout && onBack && (
              <Button
                variant="ghost"
                size="compact"
                leftIcon={arrow}
                onClick={onBack}
              >
                {screen.parentTitle}
              </Button>
            )}
            {!isSingleLayout && (
              <div className="navigation-modal__row">
                <h3>{screen.title}</h3>
                {screen.action}
              </div>
            )}
            {screen.body}
          </div>
          {(screen.footer || footerAction) && (
            <div className="navigation-modal__footer">
              {screen.footer}
              {footerAction}
            </div>
          )}
        </section>
      </div>
    </Modal>
  );
};
