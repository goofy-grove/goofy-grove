import { Button, Input, Text } from '@goofy-grove/ui';
import { IconLogout } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useUpdateCurrentUserMutation } from '@pages/account/model';

import { useAvatarChange } from '@features/avatar-change';

import { useAuth } from '@entities/auth';

import { getApiErrorMessage } from '@shared/lib';
import { Form, PageHeader } from '@shared/ui';

import './styles.scss';

export const AccountPage = () => {
  const { t } = useTranslation();

  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const updateCurrentUser = useUpdateCurrentUserMutation();

  const {
    avatarChange,
    avatarPreviewUrl,
    avatarUid,
    canRemove,
    canReset,
    remove,
    reset,
    selectFile,
  } = useAvatarChange(user?.avatar_uid ?? undefined);

  const hasChanges = avatarChange.type !== 'keep';

  const handleSubmit = async () => {
    if (!hasChanges || updateCurrentUser.isPending) {
      return;
    }

    try {
      await updateCurrentUser.mutateAsync({ avatarChange });

      reset();
    } catch {
      return;
    }
  };

  const handleLogout = async () => {
    await logout();
    void navigate({ to: '/login', replace: true });
  };

  return (
    <div className="account-page">
      <PageHeader title={t('account.title')}>
        <Button
          variant="ghost"
          color="error"
          onClick={() => void handleLogout()}
          leftIcon={<IconLogout />}
        >
          {t('auth.logout')}
        </Button>
      </PageHeader>

      <Text className="account-page__intro">{t('account.intro')}</Text>

      <Form
        avatarProps={{
          fallbackName: user?.username,
          fileUid: avatarUid,
          previewUrl: avatarPreviewUrl,
        }}
        headingText={t('account.info.title')}
        submitLabel={t('account.info.save')}
        isPending={updateCurrentUser.isPending}
        isSubmitDisabled={!hasChanges}
        errorMessage={
          updateCurrentUser.isError
            ? getApiErrorMessage(updateCurrentUser.error, t)
            : undefined
        }
        onSubmit={handleSubmit}
        onPortraitChange={selectFile}
        onPortraitRemove={canRemove ? remove : undefined}
        onPortraitReset={canReset ? reset : undefined}
      >
        <Input
          label={t('account.info.username')}
          value={user?.username}
          isCopyable
          disabled
        />
      </Form>
    </div>
  );
};
