import { createContext } from 'react';

import type { CropperRefObject } from './types';

export const CropCropperContext = createContext<CropperRefObject | null>(null);
