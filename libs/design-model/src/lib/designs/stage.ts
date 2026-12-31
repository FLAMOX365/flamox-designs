// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const stage: IDesign<'stage'> = {
    id: 'stage',
    name: 'Stage',
    description: 'Big full-width image with the content on top.',
    sketch: sketch(
        shape('brand', 31, 40, 238, 68, 0),
        shape('light', 46, 56, 48, 5),
        shape('light', 46, 68, 118, 9),
        shape('light', 46, 82, 78, 9),
        shape('field', 44, 118, 64, 42),
        shape('field', 118, 118, 64, 42),
        shape('field', 192, 118, 64, 42),
    ),
    media: {
        website: {
            description: 'A picture across the full width with the headline on it, cards overlap its lower edge. Impressive and versatile.',
            picture: 'landscape',
        },
        booking: {
            description: 'A large picture or colour area across the full width, the booking lies on a card on top of it. Impressive and versatile.',
            picture: 'landscape',
        },
        email: {
            description:
                'A wide picture and below it the headline on a dark stage, without a picture on the brand colour; the message lies on a card that overlaps the stage. Confident and versatile.',
            picture: 'landscape',
        },
        document: {
            description: 'A picture or brand colour across the full width of the page, below it a large title and the key facts. Confident and versatile.',
            picture: 'landscape',
        },
    },
    selectable: true,
};
