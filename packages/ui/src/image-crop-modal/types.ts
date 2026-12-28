import type { ComponentProps, RefObject } from 'react';
import type { CropperRef, SimpleHandler } from 'react-advanced-cropper';

export type ImageCropModalLabels = {
  title: string;
  hint: string;
  zoomIn: string;
  zoomOut: string;
  error: string;
  cancel: string;
  apply: string;
};

export type ImageCropModalProps = {
  image: File;
  labels: ImageCropModalLabels;
  onCrop?: (file: File) => void;
  onCancel?: () => void;
};

export type CropperRefObject = RefObject<CropperRef | null>;

export type CenterResizeHandlerProps = ComponentProps<typeof SimpleHandler>;
