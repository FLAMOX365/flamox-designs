/**
 * The kind of an award.
 *
 * @public
 */
export type BookingAwardKind = 'ASSOCIATION_MEMBER' | 'CERTIFICATE' | 'GUILD_BUSINESS' | 'MASTER_BUSINESS' | 'OTHER';

/**
 * An award of the organization.
 *
 * @public
 */
export interface IBookingAward {
    readonly kind: BookingAwardKind;
    readonly title: string;
    /** The complete address of the logo. */
    readonly logoUrl: string | null;
    /** The symbol shown without a logo; without one a star. */
    readonly icon: string | null;
    /** The color of the symbol; without one the color of the page. */
    readonly color: string | null;
}

/**
 * What speaks for the organization. The design decides which part appears.
 *
 * @public
 */
export interface IBookingTrust {
    readonly rating: { readonly average: number; readonly answerCount: number } | null;
    readonly quotes: readonly { readonly text: string; readonly average: number }[];
    readonly awards: readonly IBookingAward[];
}
