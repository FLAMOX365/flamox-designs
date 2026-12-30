// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const magazine: IDesign<'magazine'> = {
    id: 'magazine',
    name: 'Magazine',
    description: 'Very large headings and staggered images, like in a magazine.',
    sketch: sketch(
        shape('text', 46, 50, 150, 14),
        shape('text', 46, 70, 104, 14),
        shape('brand', 154, 82, 102, 54, 4),
        shape('line', 46, 96, 90, 5),
        shape('line', 46, 106, 72, 5),
        shape('field', 46, 124, 92, 34),
        shape('line', 154, 146, 102, 5),
        shape('line', 154, 155, 64, 5),
    ),
    media: {
        website: {
            description: 'Very large headlines, staggered pictures and a strong rule, like a printed magazine. Editorial and premium.',
            picture: 'landscape',
        },
        booking: {
            description: 'A very large headline that reaches into a staggered picture, the booking follows below. Editorial and premium.',
            picture: 'landscape',
        },
        email: {
            description: 'A very large headline beside a tall picture, strong rules instead of cards. Editorial and premium.',
            picture: 'portrait',
        },
        document: {
            description: 'A very large headline, thin lines and a tall picture beside the title. Editorial and premium.',
            picture: 'portrait',
        },
    },
    selectable: true,
};
