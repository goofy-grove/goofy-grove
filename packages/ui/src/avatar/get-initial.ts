import { graphemeSegmenter } from './constants';

export const getInitial = (name: string) => {
  const trimmed = name.trimStart();

  const first = graphemeSegmenter
    ? graphemeSegmenter.segment(trimmed).containing(0)?.segment
    : trimmed.match(/^./u)?.[0];

  return first?.toLocaleUpperCase();
};
