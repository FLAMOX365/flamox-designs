/**
 * The layouts of sealed designs with the schema version 1. The list is complete and never changes.
 *
 * @public
 */
export const issuedDocumentLayouts = Object.freeze(['STAGE', 'BANNER', 'GRID', 'MAGAZINE', 'TILES', 'SPLIT', 'PERSONAL', 'ARCH'] as const);

/**
 * A layout of sealed designs with the schema version 1.
 *
 * @public
 */
export type IssuedDocumentLayout = (typeof issuedDocumentLayouts)[number];
