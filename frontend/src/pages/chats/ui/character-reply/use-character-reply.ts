import { useCallback, useEffect, useRef, useState } from 'react';

import type { UseCharacterReplyOptions } from './types';

export const useCharacterReply = ({
  characters,
  initialGeneratingCharacterId,
  onGenerate,
  onError,
}: UseCharacterReplyOptions) => {
  const initialCharacterId = initialGeneratingCharacterId ?? null;

  const [generatingCharacterId, setGeneratingCharacterId] = useState<
    string | null
  >(initialCharacterId);

  const activeCharacterId = useRef<string | null>(initialCharacterId);
  const controller = useRef<AbortController | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      controller.current?.abort();
      controller.current = null;
    };
  }, []);

  const trigger = useCallback(
    (characterId: string) => {
      if (activeCharacterId.current) {
        return;
      }

      const abortController = new AbortController();

      activeCharacterId.current = characterId;
      controller.current = abortController;
      setGeneratingCharacterId(characterId);

      void onGenerate(characterId, abortController.signal)
        .catch((error: unknown) => {
          if (!abortController.signal.aborted) {
            onError?.(error);
          }
        })
        .finally(() => {
          if (controller.current !== abortController) {
            return;
          }

          controller.current = null;
          activeCharacterId.current = null;

          if (mounted.current) {
            setGeneratingCharacterId(null);
          }
        });
    },
    [onGenerate, onError],
  );

  const stop = useCallback(() => {
    const abortController = controller.current;

    controller.current = null;
    activeCharacterId.current = null;
    abortController?.abort();
    setGeneratingCharacterId(null);
  }, []);

  const generatingCharacter =
    characters.find((character) => character.id === generatingCharacterId) ??
    null;

  return {
    generatingCharacterId,
    generatingCharacter,
    isGenerating: generatingCharacterId !== null,
    trigger,
    stop,
  };
};
