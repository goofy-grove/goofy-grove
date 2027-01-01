import { useBreakpoint } from '../hooks';

import { NavigationModal } from './navigation-modal';
import { NavigationPage } from './navigation-page';

import type { AdaptiveNavigationProps } from './types';

export const AdaptiveNavigation = (props: AdaptiveNavigationProps) => {
  const isMobile = useBreakpoint('tablet-sm');

  return isMobile ? (
    <NavigationPage {...props} />
  ) : (
    <NavigationModal {...props} />
  );
};
