import { IconArrowLeft } from '@tabler/icons-react';

import { Button } from '../../button';

import type { AdaptiveNavigationProps } from '../types';

import './styles.scss';

export const NavigationPage = ({
  isOpen,
  title,
  subtitle,
  screen,
  isHub,
  hubHeader,
  navigation,
  navigationFooter,
  onBack,
  onClose,
  layout,
}: AdaptiveNavigationProps) => {
  if (!isOpen) {
    return null;
  }

  const shouldShowScreenTitle = layout === 'sections' ? !isHub : !!onBack;

  return (
    <section className="navigation-page">
      <header className="navigation-page__header">
        <Button
          variant="ghost"
          leftIcon={<IconArrowLeft size={18} />}
          onClick={onBack ?? onClose}
        />
        <div className="navigation-page__heading">
          <h2>{shouldShowScreenTitle ? screen.title : title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </header>
      <div className="navigation-page__body" key={isHub ? 'hub' : screen.key}>
        {isHub ? (
          <>
            {hubHeader}
            {navigation}
            {navigationFooter}
          </>
        ) : (
          screen.body
        )}
      </div>
      {!isHub && (screen.footer || screen.action) && (
        <div className="navigation-page__footer">
          {screen.footer}
          {screen.action}
        </div>
      )}
    </section>
  );
};
