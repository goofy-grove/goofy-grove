import { ImageCropModal } from '@goofy-grove/ui';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fn } from 'storybook/test';

import type { Meta, StoryObj } from '@storybook/react-vite';

const createSampleFile = async () => {
  const canvas = document.createElement('canvas');

  canvas.width = 800;
  canvas.height = 600;

  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('Failed to get canvas context');
  }

  const gradient = context.createLinearGradient(0, 0, 800, 600);

  gradient.addColorStop(0, '#1f3b2f');
  gradient.addColorStop(0.55, '#6d8f6b');
  gradient.addColorStop(1, '#f2d39b');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 800, 600);

  context.fillStyle = '#f6efcf';
  context.beginPath();
  context.arc(560, 180, 90, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = '#283d32';
  context.beginPath();
  context.moveTo(0, 600);
  context.lineTo(190, 400);
  context.lineTo(360, 520);
  context.lineTo(560, 360);
  context.lineTo(800, 560);
  context.lineTo(800, 600);
  context.closePath();
  context.fill();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );

  if (!blob) {
    throw new Error('Failed to encode sample image');
  }

  return new File([blob], 'sample.png', { type: 'image/png' });
};

const CropPreview = () => {
  const [image, setImage] = useState<File | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    let cancelled = false;

    void createSampleFile().then((file) => {
      if (!cancelled) {
        setImage(file);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!image) {
    return null;
  }

  return (
    <ImageCropModal
      image={image}
      labels={{
        title: t('image_crop.title'),
        hint: t('image_crop.hint'),
        zoomIn: t('image_crop.zoom_in'),
        zoomOut: t('image_crop.zoom_out'),
        error: t('image_crop.error'),
        cancel: t('common.cancel'),
        apply: t('image_crop.apply'),
      }}
      onCrop={fn()}
      onCancel={fn()}
    />
  );
};

const meta = {
  title: 'Controls/Image crop',
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <CropPreview />,
};
