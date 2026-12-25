import { IconCheck } from '@tabler/icons-react';
import { useRef, useState, type FC } from 'react';
import {
  Cropper,
  ImageRestriction,
  RectangleStencil,
  type CropperRef,
} from 'react-advanced-cropper';
import { useTranslation } from 'react-i18next';
import 'react-advanced-cropper/dist/style.css';

import { Alert } from '@shared/ui/alert';
import { Button } from '@shared/ui/button';
import { useObjectUrl } from '@shared/ui/hooks';
import { IconLoader } from '@shared/ui/icons';
import { Modal } from '@shared/ui/modal';
import { Text } from '@shared/ui/text';

import { canvasToFile } from './canvas-to-file';
import { CROP_STENCIL_PROPS, OUTPUT_SIZE } from './constants';

import type { ImageCropModalProps } from './types';

import './styles.scss';

export const ImageCropModal: FC<ImageCropModalProps> = ({
  image,
  title,
  onCrop,
  onCancel,
}) => {
  const { t } = useTranslation();
  const imageUrl = useObjectUrl(image);
  const cropperRef = useRef<CropperRef>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const resolvedTitle = title ?? t('image_crop.title');

  const handleCancel = () => {
    if (isPending) {
      return;
    }

    onCancel?.();
  };

  const handleReady = () => setIsReady(true);

  const handleError = () => {
    setIsReady(false);
    setHasError(true);
  };

  const handleApply = async () => {
    const canvas = cropperRef.current?.getCanvas({
      width: OUTPUT_SIZE,
      height: OUTPUT_SIZE,
      fillColor: '#ffffff',
      imageSmoothingQuality: 'high',
    });

    if (!canvas || isPending) {
      return;
    }

    setIsPending(true);
    setHasError(false);

    try {
      const croppedFile = await canvasToFile(canvas);

      setIsPending(false);
      onCrop?.(croppedFile);
    } catch {
      setHasError(true);
      setIsPending(false);
    }
  };

  return (
    <Modal
      isOpen
      className="image-crop-modal"
      title={
        <Text tag="h3" className="image-crop-modal__title">
          {resolvedTitle}
        </Text>
      }
      onClose={handleCancel}
    >
      <div className="image-crop-modal__content">
        <div className="image-crop-modal__viewport">
          {imageUrl && (
            <Cropper
              ref={cropperRef}
              src={imageUrl}
              className="image-crop-modal__cropper"
              imageRestriction={ImageRestriction.stencil}
              stencilComponent={RectangleStencil}
              stencilProps={CROP_STENCIL_PROPS}
              onReady={handleReady}
              onError={handleError}
            />
          )}
        </div>

        <p className="image-crop-modal__hint">{t('image_crop.hint')}</p>

        {hasError && <Alert type="error" message={t('image_crop.error')} />}

        <div className="image-crop-modal__actions">
          <Button variant="ghost" disabled={isPending} onClick={handleCancel}>
            {t('common.cancel')}
          </Button>

          <Button
            disabled={isPending || !isReady}
            leftIcon={
              isPending ? <IconLoader isAnimated /> : <IconCheck size={18} />
            }
            onClick={() => void handleApply()}
          >
            {t('image_crop.apply')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
