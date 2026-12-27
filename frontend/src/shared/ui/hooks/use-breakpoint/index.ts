import { useMediaQuery } from 'react-responsive';

import { BREAKPOINT_VARIABLES } from './constants';

const getBreakpointQuery = (breakpoint: keyof typeof BREAKPOINT_VARIABLES) => {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(BREAKPOINT_VARIABLES[breakpoint])
    .trim();

  return `screen and (max-width: ${value})`;
};

export const useBreakpoint = (breakpoint: keyof typeof BREAKPOINT_VARIABLES) =>
  useMediaQuery({ query: getBreakpointQuery(breakpoint) });

export const matchesBreakpoint = (
  breakpoint: keyof typeof BREAKPOINT_VARIABLES,
) => window.matchMedia(getBreakpointQuery(breakpoint)).matches;
