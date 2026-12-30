/**
 * One stated fact.
 *
 * @public
 */
export interface IMailFact {
    /**
     * What the fact is about.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The fact itself.
     *
     * @public
     * @readonly
     */
    readonly value: string;
}
