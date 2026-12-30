// #region Imports

import type { IDesign } from './IDesign.js';
import { shape, sketch } from './sketch.js';

// #endregion

export const article: IDesign<'article'> = {
    id: 'article',
    name: 'Products',
    description: 'What you offer comes first, in a clear grid with frames.',
    sketch: sketch(
        shape('active', 44, 44, 150, 18),
        shape('brand', 202, 44, 54, 19, 4),
        shape('field', 44, 74, 64, 52),
        shape('text', 44, 136, 46, 6),
        shape('line', 44, 148, 32, 5),
        shape('field', 118, 74, 64, 52),
        shape('text', 118, 136, 46, 6),
        shape('line', 118, 148, 32, 5),
        shape('field', 192, 74, 64, 52),
        shape('text', 192, 136, 46, 6),
        shape('line', 192, 148, 32, 5),
    ),
    media: {
        website: {
            description: 'The products come first: search, categories and a dense grid of framed cards. Practical, for a large assortment.',
            picture: 'landscape',
        },
        booking: {
            description: 'A low head, topics and selected products follow right away as framed cards in several columns. Practical and direct.',
            picture: 'landscape',
        },
        email: {
            description: 'A low head, key facts and products stand out as framed cards. Practical and direct.',
            picture: 'landscape',
        },
        document: {
            description: 'A small head, the positions start as far up as possible and show larger product pictures. Practical and direct.',
            picture: 'landscape',
        },
    },
    selectable: true,
};
