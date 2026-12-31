// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const compact: IDesign<'compact'> = {
    id: 'compact',
    name: 'Compact',
    description: 'Narrow band at the top, everything important right away as tiles.',
    sketch: sketch(
        shape('brand', 31, 40, 238, 26, 0),
        shape('light', 44, 49, 92, 8),
        shape('field', 44, 75, 64, 38),
        shape('text', 54, 85.5, 34, 5),
        shape('line', 54, 96.5, 44, 5),
        shape('field', 118, 75, 64, 38),
        shape('text', 128, 85.5, 34, 5),
        shape('line', 128, 96.5, 44, 5),
        shape('field', 192, 75, 64, 38),
        shape('text', 202, 85.5, 34, 5),
        shape('line', 202, 96.5, 44, 5),
        shape('field', 44, 121, 64, 38),
        shape('text', 54, 131.5, 34, 5),
        shape('line', 54, 142.5, 44, 5),
        shape('field', 118, 121, 64, 38),
        shape('text', 128, 131.5, 34, 5),
        shape('line', 128, 142.5, 44, 5),
        shape('field', 192, 121, 64, 38),
        shape('text', 202, 131.5, 34, 5),
        shape('line', 202, 142.5, 44, 5),
    ),
    media: {
        website: {
            description: 'A narrow band on top, everything important follows right away on small tiles. Clear and to the point.',
            picture: 'landscape',
        },
        booking: {
            description:
                'A low head tile with headline and picture above a line in the main colour, the booking starts right away on tiles. Clear and to the point.',
            picture: 'landscape',
        },
        email: {
            description:
                'A narrow plain head with the logo, a tile with headline and picture above a line in the main colour, every further part lies on its own tile. Clear and to the point.',
            picture: 'landscape',
        },
        document: {
            description: 'A plain head above a line in the main colour, facts, total and areas lie on tiles. Clear and to the point.',
            picture: 'landscape',
        },
    },
    selectable: true,
};
