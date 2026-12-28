import { OUTPUT_FILENAME, OUTPUT_MIME_TYPE, OUTPUT_QUALITY } from './constants';

export const canvasToFile = (canvas: HTMLCanvasElement) =>
  new Promise<File>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode image'));

          return;
        }

        resolve(
          new File([blob], OUTPUT_FILENAME, {
            type: OUTPUT_MIME_TYPE,
            lastModified: Date.now(),
          }),
        );
      },
      OUTPUT_MIME_TYPE,
      OUTPUT_QUALITY,
    );
  });
