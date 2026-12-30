/**
 * The pages a customer sees while booking, in their order. An editor offers them to show a design on each of them.
 *
 * @public
 */
export const bookingSampleViews = Object.freeze(['topic', 'time', 'contact', 'booked'] as const);

/**
 * A page a customer sees while booking.
 *
 * @public
 */
export type BookingSampleView = (typeof bookingSampleViews)[number];
