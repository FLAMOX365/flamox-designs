/**
 * The fonts of sealed designs with the schema version 1. `LAYOUT` is the font the layout was drawn with. The list is complete and never changes.
 *
 * @public
 */
export const issuedDocumentFonts = Object.freeze([
    'LAYOUT',
    'MANROPE',
    'DM_SANS',
    'NEWSREADER',
    'OUTFIT',
    'ARCHIVO',
    'BRICOLAGE',
    'JAKARTA',
    'SOURCE_SERIF',
] as const);

/**
 * A font of sealed designs with the schema version 1.
 *
 * @public
 */
export type IssuedDocumentFont = (typeof issuedDocumentFonts)[number];
