export type ImageCropModalProps = {
  image: File;
  title?: string;
  onCrop?: (file: File) => void;
  onCancel?: () => void;
};
