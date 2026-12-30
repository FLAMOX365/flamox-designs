/**
 * The looks of the surfaces in the brand color. `PRINT` keeps them light to save toner.
 *
 * @public
 */
export const documentSurfaces = Object.freeze(['SOLID', 'GRADIENT', 'PRINT'] as const);

/**
 * A look of the surfaces in the brand color.
 *
 * @public
 */
export type DocumentSurface = (typeof documentSurfaces)[number];
