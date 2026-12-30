// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const classic: IDesign<'classic'> = {
    id: 'classic',
    name: 'Classic',
    description: 'Text and image side by side, with alternating calm color areas below.',
    sketch: sketch(
        shape('accent', 46, 54, 34, 5),
        shape('text', 46, 67, 92, 9),
        shape('text', 46, 81, 66, 9),
        shape('line', 46, 99, 84, 5),
        shape('brand', 160, 48, 96, 62, 4),
        shape('line', 31, 122, 238, 49, 0),
        shape('text', 46, 136, 76, 7),
        shape('text', 46, 150, 108, 5),
    ),
    media: {
        website: {
            description: 'Text on the left, picture on the right, calm tinted areas alternate below. Friendly and familiar.',
            picture: 'landscape',
        },
        booking: {
            description: 'Headline on the left, picture on the right, the booking follows below. Friendly and familiar.',
            picture: 'landscape',
        },
        email: {
            description: 'Text on the left, picture on the right, the areas below alternate between a plain and a tinted ground. Friendly and familiar.',
            picture: 'landscape',
        },
        document: {
            description: 'Title on the left, picture on the right, a short accent line and alternating tinted sections. Friendly and familiar.',
            picture: 'landscape',
        },
    },
    selectable: true,
};
