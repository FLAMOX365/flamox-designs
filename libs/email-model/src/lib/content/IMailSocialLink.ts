/**
 * A link to a public page of the organization.
 *
 * @public
 */
export interface IMailSocialLink {
    /**
     * The visible text.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The checked address.
     *
     * @public
     * @readonly
     */
    readonly url: string;
}
