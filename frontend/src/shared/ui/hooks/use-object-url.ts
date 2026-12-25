import { useEffect, useState } from 'react';

export const useObjectUrl = (file?: File) => {
  const [cache, setCache] = useState<{ file: File; url: string } | null>(null);

  useEffect(() => {
    if (!file) {
      return;
    }

    const url = URL.createObjectURL(file);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCache({ file, url });

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) {
    return undefined;
  }

  return cache?.file === file ? cache.url : undefined;
};
