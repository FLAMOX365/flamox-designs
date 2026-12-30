/**
 * A product the customer wants to talk about.
 *
 * @public
 */
export interface IBookingProduct {
    readonly name: string;
    /** The chosen variant in words. */
    readonly choice?: string | null;
}
