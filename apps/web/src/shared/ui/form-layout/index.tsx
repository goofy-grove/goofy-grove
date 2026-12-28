import { IconArrowLeft } from '@tabler/icons-react';
import { type FC } from 'react';

import { Button } from '@shared/ui/button';
import { IconLoader } from '@shared/ui/icons';
import { Text } from '@shared/ui/text';

import type { FormLayoutProps } from './types';

import './styles.scss';

export const FormLayout: FC<FormLayoutProps> = ({
  title,
  intro,
  backLabel,
  onBack,
  backDisabled,
  isLoading,
  notFound,
  notFoundMessage,
  className,
  children,
}) => {
  if (isLoading) {
    return (
      <div className="form-layout__loader">
        <IconLoader size={64} isAnimated />
      </div>
    );
  }

  const layoutClassName = `form-layout scrollbar${className ? ` ${className}` : ''}`;

  if (notFound) {
    return (
      <div className={layoutClassName}>
        <Text>{notFoundMessage}</Text>

        <Button onClick={onBack}>{backLabel}</Button>
      </div>
    );
  }

  return (
    <div className={layoutClassName}>
      <div className="form-layout__header">
        <Text tag="h2">{title}</Text>

        <Button
          variant="ghost"
          disabled={backDisabled}
          leftIcon={<IconArrowLeft size={18} />}
          onClick={onBack}
        >
          {backLabel}
        </Button>
      </div>

      <p className="form-layout__intro">{intro}</p>

      {children}
    </div>
  );
};
