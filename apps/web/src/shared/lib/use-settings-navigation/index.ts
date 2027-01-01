import { useLocation, useNavigate, useRouter } from '@tanstack/react-router';

import { SettingsHistoryStateSchema, SettingsSearchSchema } from './schema';

export const useSettingsNavigation = <Target extends object>() => {
  const navigate = useNavigate();
  const router = useRouter();
  const location = useLocation();

  const hasSettings = SettingsSearchSchema.safeParse(location.search).success;

  const { settingsDepth, settingsFromLink } = SettingsHistoryStateSchema.parse(
    hasSettings ? location.state : {},
  );

  const isFromDirectLink =
    hasSettings && (settingsDepth === 0 || settingsFromLink);

  const navigateToSettings = (target?: Target, shouldReplace = false) => {
    void navigate({
      to: '.',
      search: { ...location.search, settings: target },
      hash: true,
      resetScroll: false,
      replace: shouldReplace,
      state: (previous) => ({
        ...previous,
        settingsFromLink: !!target && isFromDirectLink,
        settingsDepth: target ? settingsDepth + (shouldReplace ? 0 : 1) : 0,
      }),
    });
  };

  const close = () => {
    if (!settingsDepth) {
      navigateToSettings(undefined, true);

      return;
    }

    if (isFromDirectLink) {
      const unsubscribe = router.subscribe('onResolved', ({ toLocation }) => {
        unsubscribe();

        if (
          toLocation.pathname === location.pathname &&
          SettingsSearchSchema.safeParse(toLocation.search).success
        ) {
          navigateToSettings(undefined, true);
        }
      });
    }

    router.history.go(-settingsDepth);
  };

  const back = () =>
    settingsDepth ? router.history.back() : navigateToSettings(undefined, true);

  return {
    close,
    back,
    canGoBack: settingsDepth > (isFromDirectLink ? 0 : 1),
    open: (target: Target) => navigateToSettings(target),
    replace: (target: Target) => navigateToSettings(target, true),
  };
};
