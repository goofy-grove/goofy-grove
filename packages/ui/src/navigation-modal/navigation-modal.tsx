import { IconArrowLeft, IconX } from '@tabler/icons-react';

import { Button } from '../button';
import { useBreakpoint } from '../hooks';
import { Modal } from '../modal';

import type { NavigationModalProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const NavigationModal: FC<NavigationModalProps> = ({
  isOpen,
  title,
  subtitle,
  navigation,
  hubHeader,
  navigationFooter,
  isHub,
  screen,
  onBack,
  onClose,
}) => {
  const mobile = useBreakpoint('tablet-sm');
  const spoke = mobile && !isHub;

  const footer = screen.footer || (mobile && screen.action);
  const arrow = <IconArrowLeft size={18} />;

  return (
    <Modal
      isOpen={isOpen}
      fullscreen={mobile}
      bodyLayout="custom"
      className={
        mobile
          ? 'navigation-modal navigation-modal--mobile'
          : 'navigation-modal'
      }
      onClose={onClose}
      onEscape={onBack ?? onClose}
    >
      <div className="navigation-modal__layout">
        <header className="navigation-modal__header">
          {spoke && onBack && (
            <Button variant="ghost" leftIcon={arrow} onClick={onBack} />
          )}
          <div className="navigation-modal__heading">
            <h2>{spoke ? screen.title : title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <Button
            variant="ghost"
            leftIcon={<IconX size={18} />}
            onClick={onClose}
          />
        </header>
        {!spoke && (
          <div className="navigation-modal__sidebar">
            {mobile && hubHeader}
            {navigation}
            {navigationFooter && (
              <div className="navigation-modal__nav-footer">
                {navigationFooter}
              </div>
            )}
          </div>
        )}
        {(!mobile || spoke) && (
          <section key={screen.key} className="navigation-modal__screen">
            <div className="navigation-modal__scroll">
              {!mobile && onBack && (
                <Button
                  variant="ghost"
                  size="compact"
                  leftIcon={arrow}
                  onClick={onBack}
                >
                  {screen.parentTitle}
                </Button>
              )}
              {!mobile && (
                <div className="navigation-modal__row">
                  <h3>{screen.title}</h3>
                  {screen.action}
                </div>
              )}
              {screen.body}
            </div>
            {footer && (
              <div className="navigation-modal__footer">
                {screen.footer}
                {mobile && screen.action}
              </div>
            )}
          </section>
        )}
      </div>
    </Modal>
  );
};
