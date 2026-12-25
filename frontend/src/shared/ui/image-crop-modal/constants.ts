export const OUTPUT_SIZE = 512;
export const OUTPUT_QUALITY = 0.9;
export const OUTPUT_MIME_TYPE = 'image/jpeg';
export const OUTPUT_FILENAME = 'avatar.jpg';

export const CROP_STENCIL_PROPS = {
  aspectRatio: 1,
  movable: false,
  handlers: {
    north: false,
    east: false,
    south: false,
    west: false,
    eastNorth: true,
    westNorth: true,
    westSouth: true,
    eastSouth: true,
  },
  lines: {
    west: false,
    north: false,
    east: false,
    south: false,
  },
  handlerClassNames: {
    default: 'image-crop-modal__handler',
    hover: 'image-crop-modal__handler--hover',
  },
  overlayClassName: 'image-crop-modal__overlay',
  previewClassName: 'image-crop-modal__preview',
};
