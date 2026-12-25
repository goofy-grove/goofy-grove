import type { ComponentProps, RefObject } from 'react';
import type { CropperRef, SimpleHandler } from 'react-advanced-cropper';

export type ImageCropModalProps = {
  image: File;
  title?: string;
  onCrop?: (file: File) => void;
  onCancel?: () => void;
};

export type CropperRefObject = RefObject<CropperRef | null>;

export type CenterResizeHandlerProps = ComponentProps<typeof SimpleHandler>;
