import { Alert, Button, IconLoader, ImageCropModal } from '@goofy-grove/ui';
import {
  IconCheck,
  IconPhotoPlus,
  IconRestore,
  IconTrash,
} from '@tabler/icons-react';
import { useRef, useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';

import { FileAvatar } from '@shared/ui/file-avatar';

import type { FormProps } from './types';

import './styles.scss';

export const Form: FC<FormProps> = ({
  errorMessage,
  isPending,
  isSubmitDisabled,
  submitLabel,
  headingHint,
  headingText,
  avatarPreviewUrl,
  hasPortrait,
  avatarUid,
  onSubmit,
  onCancel,
  onPortraitChange,
  onPortraitRemove,
  onPortraitReset,
  children,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageToCrop, setImageToCrop] = useState<File | null>(null);
  const hasAvatarImage = Boolean(avatarUid || avatarPreviewUrl);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      if (file.type === 'image/gif') {
        onPortraitChange?.(file);
      } else {
        setImageToCrop(file);
      }
    }

    event.target.value = '';
  };

  const handleCropApply = (file: File) => {
    setImageToCrop(null);
    onPortraitChange?.(file);
  };

  const handleCropCancel = () => setImageToCrop(null);

  return (
    <>
      <form className="app-form" aria-busy={isPending} onSubmit={handleSubmit}>
        <div
          className={`app-form__body ${!hasPortrait ? 'app-form__body--without-portrait' : ''}`}
        >
          {hasPortrait && (
            <section
              className="app-form__portrait"
              aria-label={t('forms.portrait')}
            >
              <span className="app-form__eyebrow">{t('forms.portrait')}</span>

              <FileAvatar
                className="app-form__avatar"
                variant="unbordered"
                fileUid={avatarUid}
                previewUrl={avatarPreviewUrl}
                alt={t('forms.portrait')}
              />

              <div className="app-form__portrait-actions">
                <Button
                  variant="ghost"
                  disabled={isPending}
                  leftIcon={<IconPhotoPlus size={18} />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {t(
                    hasAvatarImage
                      ? 'forms.change_portrait'
                      : 'forms.add_portrait',
                  )}
                </Button>

                {onPortraitRemove && hasAvatarImage && (
                  <Button
                    variant="ghost"
                    color="error"
                    disabled={isPending}
                    leftIcon={<IconTrash size={18} />}
                    onClick={onPortraitRemove}
                  >
                    {t('forms.remove_portrait')}
                  </Button>
                )}

                {onPortraitReset && (
                  <Button
                    variant="ghost"
                    color="error"
                    disabled={isPending}
                    leftIcon={<IconRestore size={18} />}
                    onClick={onPortraitReset}
                  >
                    {t('forms.reset_portrait')}
                  </Button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/gif"
                hidden
                disabled={isPending}
                onChange={handleFileChange}
              />

              <p className="app-form__hint">{t('forms.portrait_hint')}</p>
            </section>
          )}

          <div className="app-form__fields">
            <div className="app-form__section-heading">
              <h2>{headingText}</h2>

              <p>{headingHint}</p>
            </div>

            {children}
          </div>
        </div>

        <div className="app-form__footer">
          {errorMessage && (
            <div className="app-form__error" role="alert">
              <Alert type="error" message={errorMessage} />
            </div>
          )}

          <span className="app-form__save-note">{t('forms.save_hint')}</span>

          <div className="app-form__actions">
            {onCancel && (
              <Button variant="ghost" disabled={isPending} onClick={onCancel}>
                {t('common.cancel')}
              </Button>
            )}

            <Button
              type="submit"
              disabled={isPending || isSubmitDisabled}
              leftIcon={
                isPending ? <IconLoader isAnimated /> : <IconCheck size={18} />
              }
            >
              {isPending ? t('forms.saving') : submitLabel}
            </Button>
          </div>
        </div>
      </form>

      {imageToCrop && (
        <ImageCropModal
          image={imageToCrop}
          labels={{
            title: t('image_crop.title'),
            hint: t('image_crop.hint'),
            zoomIn: t('image_crop.zoom_in'),
            zoomOut: t('image_crop.zoom_out'),
            error: t('image_crop.error'),
            cancel: t('common.cancel'),
            apply: t('image_crop.apply'),
          }}
          onCrop={handleCropApply}
          onCancel={handleCropCancel}
        />
      )}
    </>
  );
};
