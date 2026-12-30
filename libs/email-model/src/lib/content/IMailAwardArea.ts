/**
 * A seal, a certificate or a membership.
 *
 * @public
 */
export interface IMailAwardArea {
    /**
     * The name of the award.
     *
     * @public
     * @readonly
     */
    readonly title: string;

    /**
     * The identifier of its picture.
     *
     * @public
     * @readonly
     */
    readonly logoId: string | null;
}
