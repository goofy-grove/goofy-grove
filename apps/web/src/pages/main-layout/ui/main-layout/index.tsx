import { Outlet, useLocation } from '@tanstack/react-router';

import { SettingsSchema } from '@pages/main-layout/model/schema';
import { SettingsOutlet } from '@pages/main-layout/ui/settings-outlet';
import { Sidebar } from '@pages/main-layout/ui/sidebar';

import './styles.scss';

export const MainLayout = () => {
  const settings = useLocation({
    select: ({ search }) =>
      'settings' in search
        ? SettingsSchema.safeParse(search.settings).data
        : undefined,
  });

  return (
    <div className="main-layout">
      <Sidebar />
      <div className="main-layout__content">
        <div className="main-layout__background" inert={!!settings}>
          <Outlet />
        </div>
        {settings && <SettingsOutlet target={settings} />}
      </div>
    </div>
  );
};
