/**
 * A person who advises customers.
 *
 * @public
 */
export interface IBookingAdvisor {
    readonly id: number;
    readonly name: string;
    /** The function of the person; without one a standard text applies. */
    readonly role: string | null;
    /** The complete address of the photo; without one the initials take its place. */
    readonly avatarUrl: string | null;
}
