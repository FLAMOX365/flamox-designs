/**
 * The person whom the recipient can turn to.
 *
 * @public
 */
export interface IMailContactArea {
    /**
     * The identifier under which the portrait is found.
     *
     * @public
     * @readonly
     */
    readonly userId: number;

    /**
     * The full name.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * The task in the organization.
     *
     * @public
     * @readonly
     */
    readonly role: string | null;

    /**
     * The phone number as people read it.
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

    /**
     * Whether a portrait exists.
     *
     * @public
     * @readonly
     */
    readonly hasPortrait: boolean;
}
