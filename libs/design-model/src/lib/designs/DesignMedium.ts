/**
 * Everything that shows a design to somebody outside of an organization.
 *
 * @public
 */
export const designMedia = Object.freeze(['website', 'booking', 'email', 'document'] as const);

/**
 * A medium of the designs.
 *
 * @public
 */
export type DesignMedium = (typeof designMedia)[number];
