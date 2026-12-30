/**
 * The organization a page belongs to.
 *
 * @public
 */
export interface IBookingBrand {
    readonly name: string;
    /** The complete address of the logo. */
    readonly logoUrl: string | null;
    /** The brand color as `#RRGGBB`. */
    readonly primaryColor: string | null;
}
