// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const split: IDesign<'split'> = {
    id: 'split',
    name: 'Split',
    description: 'Two halves with fine lines, one of them in your main color.',
    sketch: sketch(
        shape('brand', 31, 40, 96, 131, 0),
        shape('light', 44, 58, 40, 5),
        shape('light', 44, 72, 66, 9),
        shape('light', 44, 86, 46, 9),
        shape('text', 142, 54, 96, 7),
        shape('line', 142, 68, 112, 5),
        shape('line', 142, 78, 82, 5),
        shape('field', 142, 96, 52, 60),
        shape('field', 203, 96, 52, 60),
    ),
    media: {
        website: {
            description: 'The headline stays on a half in the main colour while the content scrolls beside it, thin rules instead of cards. Bold.',
            picture: 'portrait',
        },
        booking: {
            description:
                'The head stays on the left in the main colour with a picture above the headline, the steps of the booking follow on the right. Bold and clear.',
            picture: 'landscape',
        },
        email: {
            description: 'The head is split into two halves: headline on the brand colour, picture beside it. Thin rules instead of cards. Bold.',
            picture: 'portrait',
        },
        document: {
            description: 'The page is split in two: content on one side, a coloured side column with facts and total on the other. Bold.',
            picture: 'portrait',
        },
    },
    selectable: true,
};
