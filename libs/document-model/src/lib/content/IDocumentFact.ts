/**
 * A labelled value, such as a date or an amount.
 *
 * @public
 */
export interface IDocumentFact {
    /**
     * The name of the value.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The formatted value.
     *
     * @public
     * @readonly
     */
    readonly value: string;
}
