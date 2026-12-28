import { IconCheck, IconMinus, IconPlus } from '@tabler/icons-react';
import { useRef, useState, type FC } from 'react';
import {
  Cropper,
  ImageRestriction,
  RectangleStencil,
  type CropperRef,
  type CropperState,
} from 'react-advanced-cropper';
import 'react-advanced-cropper/dist/style.css';

import { Alert } from '../alert';
import { Button } from '../button';
import { useObjectUrl } from '../hooks';
import { IconLoader } from '../icon-loader';
import { Modal } from '../modal';
import { Text } from '../text';

import { canvasToFile } from './canvas-to-file';
import {
  CROP_STENCIL_PROPS,
  CROP_TRANSFORM_PROPS,
  MAX_ZOOM,
  MIN_ZOOM,
  OUTPUT_SIZE,
  ZOOM_EPSILON,
  ZOOM_STEP,
} from './constants';
import { CropCropperContext } from './crop-context';

import type { ImageCropModalProps } from './types';

import './styles.scss';

const getFitAreaSize = (state: CropperState) => {
  const boundaryRatio = state.boundary.width / state.boundary.height;
  const imageRatio = state.imageSize.width / state.imageSize.height;

  return imageRatio < boundaryRatio
    ? {
        width: state.imageSize.height * boundaryRatio,
        height: state.imageSize.height,
      }
    : {
        width: state.imageSize.width,
        height: state.imageSize.width / boundaryRatio,
      };
};

const getAreaSizeRestrictions = (state: CropperState) => {
  const fitArea = getFitAreaSize(state);

  return {
    minWidth: fitArea.width / MAX_ZOOM,
    minHeight: fitArea.height / MAX_ZOOM,
    maxWidth: fitArea.width,
    maxHeight: fitArea.height,
  };
};

const getRelativeZoom = (state: CropperState) => {
  if (!state.visibleArea) {
    return MIN_ZOOM;
  }

  return getFitAreaSize(state).width / state.visibleArea.width;
};

export const ImageCropModal: FC<ImageCropModalProps> = ({
  image,
  labels,
  onCrop,
  onCancel,
}) => {
  const imageUrl = useObjectUrl(image);
  const cropperRef = useRef<CropperRef>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [zoom, setZoom] = useState(MIN_ZOOM);

  const handleCancel = () => {
    if (isPending) {
      return;
    }

    onCancel?.();
  };

  const handleUpdate = (cropper: CropperRef) => {
    const state = cropper.getState();

    if (state) {
      setZoom(getRelativeZoom(state));
    }
  };

  const handleReady = (cropper: CropperRef) => {
    setIsReady(true);
    handleUpdate(cropper);
  };

  const handleError = () => {
    setIsReady(false);
    setHasError(true);
  };

  const handleZoomOut = () => cropperRef.current?.zoomImage(1 / ZOOM_STEP);

  const handleZoomIn = () => cropperRef.current?.zoomImage(ZOOM_STEP);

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
          {labels.title}
        </Text>
      }
      onClose={handleCancel}
    >
      <div className="image-crop-modal__content">
        <div className="image-crop-modal__viewport">
          {imageUrl && (
            <CropCropperContext.Provider value={cropperRef}>
              <Cropper
                ref={cropperRef}
                src={imageUrl}
                className="image-crop-modal__cropper"
                areaSizeRestrictions={getAreaSizeRestrictions}
                imageRestriction={ImageRestriction.stencil}
                transformImage={CROP_TRANSFORM_PROPS}
                stencilComponent={RectangleStencil}
                stencilProps={CROP_STENCIL_PROPS}
                onUpdate={handleUpdate}
                onReady={handleReady}
                onError={handleError}
              />
            </CropCropperContext.Provider>
          )}
        </div>

        <div className="image-crop-modal__toolbar">
          <p className="image-crop-modal__hint">{labels.hint}</p>

          <div className="image-crop-modal__zoom">
            <Button
              variant="ghost"
              disabled={
                isPending || !isReady || zoom <= MIN_ZOOM + ZOOM_EPSILON
              }
              leftIcon={<IconMinus size={18} />}
              aria-label={labels.zoomOut}
              title={labels.zoomOut}
              onClick={handleZoomOut}
            />

            <Button
              variant="ghost"
              disabled={
                isPending || !isReady || zoom >= MAX_ZOOM - ZOOM_EPSILON
              }
              leftIcon={<IconPlus size={18} />}
              aria-label={labels.zoomIn}
              title={labels.zoomIn}
              onClick={handleZoomIn}
            />
          </div>
        </div>

        {hasError && <Alert type="error" message={labels.error} />}

        <div className="image-crop-modal__actions">
          <Button variant="ghost" disabled={isPending} onClick={handleCancel}>
            {labels.cancel}
          </Button>

          <Button
            disabled={isPending || !isReady}
            leftIcon={
              isPending ? <IconLoader isAnimated /> : <IconCheck size={18} />
            }
            onClick={() => void handleApply()}
          >
            {labels.apply}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
