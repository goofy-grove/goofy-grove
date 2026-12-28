import { useContext, useRef, type FC } from 'react';
import { SimpleHandler, type Coordinates } from 'react-advanced-cropper';

import { CropCropperContext } from './crop-context';

import type { CenterResizeHandlerProps } from './types';

export const CenterResizeHandler: FC<CenterResizeHandlerProps> = (props) => {
  const { horizontalPosition, verticalPosition, onMoveEnd } = props;
  const cropperRef = useContext(CropCropperContext);
  const reference = useRef<Coordinates | null>(null);

  const handleMove: CenterResizeHandlerProps['onMove'] = (shift) => {
    const cropper = cropperRef?.current;
    const state = cropper?.getState();

    if (!cropper || !state?.coordinates) {
      return;
    }

    if (!reference.current) {
      reference.current = { ...state.coordinates };
    }

    const horizontalSign = horizontalPosition === 'east' ? 1 : -1;
    const verticalSign = verticalPosition === 'south' ? 1 : -1;
    const delta = (horizontalSign * shift.left + verticalSign * shift.top) / 2;

    cropper.resizeCoordinates(
      'center',
      { left: delta, top: delta },
      { reference: reference.current },
    );
  };

  const handleMoveEnd = () => {
    reference.current = null;
    onMoveEnd?.();
  };

  return (
    <SimpleHandler {...props} onMove={handleMove} onMoveEnd={handleMoveEnd} />
  );
};
