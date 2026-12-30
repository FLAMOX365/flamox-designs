/**
 * The salutations of the form, in the order of the selection.
 *
 * @public
 */
export const bookingSalutations = Object.freeze(['MS', 'MR', 'DIVERSE'] as const);

/**
 * A salutation of the form.
 *
 * @public
 */
export type BookingSalutation = (typeof bookingSalutations)[number];
