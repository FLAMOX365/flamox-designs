// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const focus: IDesign<'focus'> = {
    id: 'focus',
    name: 'Focus',
    description: 'Everything calm in a narrow column in the middle.',
    sketch: sketch(
        shape('line', 126, 54, 48, 5),
        shape('text', 96, 68, 108, 9),
        shape('text', 114, 82, 72, 9),
        shape('line', 102, 102, 96, 5),
        shape('line', 114, 112, 72, 5),
        shape('active', 112, 128, 75, 18),
    ),
    media: {
        website: {
            description: 'One narrow centred column with a lot of white space and very round pictures. Quiet and personal.',
            picture: 'landscape',
        },
        booking: {
            description: 'Head and booking share one narrow centred column, the picture has very round corners. Quiet and personal.',
            picture: 'landscape',
        },
        email: {
            description:
                'One narrow centred column without a card, centred headline, below it a wide picture with strongly rounded corners and a lot of white space. Quiet and personal, like a letter.',
            picture: 'landscape',
        },
        document: {
            description: 'A lot of white space, a restrained head and one picture with round corners. Quiet and personal, like a letter.',
            picture: 'landscape',
        },
    },
    selectable: true,
};
