/**
 * The person who looks after the recipient.
 *
 * @public
 */
export interface IDocumentContact {
    /**
     * The full name.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * The task of the person.
     *
     * @public
     * @readonly
     */
    readonly role: string | null;

    /**
     * The phone number.
     *
     * @public
     * @readonly
     */
    readonly phone: string | null;

    /**
     * The email address.
     *
     * @public
     * @readonly
     */
    readonly email: string | null;
}
