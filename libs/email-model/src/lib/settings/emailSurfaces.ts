/**
 * The looks of the surfaces in the main color.
 *
 * @public
 */
export const emailSurfaces = Object.freeze(['SOLID', 'GRADIENT'] as const);

/**
 * A look of the surfaces in the main color.
 *
 * @public
 */
export type EmailSurface = (typeof emailSurfaces)[number];
