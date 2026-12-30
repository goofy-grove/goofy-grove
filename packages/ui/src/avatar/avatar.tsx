import { IconUser } from '@tabler/icons-react';
import { type FC, useState } from 'react';

import { getInitial } from './get-initial';

import type { AvatarProps } from './types';

import './styles.scss';

export const Avatar: FC<AvatarProps> = ({
  className,
  fallbackName,
  fallback = <IconUser size={32} stroke={1.5} aria-hidden="true" />,
  size = 'medium',
  src,
  color = 'primary',
  ...props
}) => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const showImage = Boolean(src) && failedSrc !== src;
  const showInitial = !showImage && fallbackName !== undefined;

  return (
    <span
      className={['avatar', size, `avatar--${color}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {showInitial && (
        <svg className="avatar__initial" viewBox="0 0 100 100">
          <text
            x="50"
            y="50"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="46"
          >
            {getInitial(fallbackName)}
          </text>
        </svg>
      )}

      {!showImage && !showInitial && fallback}

      {showImage && src && (
        <img
          className="avatar__image"
          src={src}
          {...props}
          onError={() => setFailedSrc(src)}
        />
      )}
    </span>
  );
};
