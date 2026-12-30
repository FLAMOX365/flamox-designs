/**
 * A position with its formatted amounts.
 *
 * @public
 */
export interface IDocumentPosition {
    /**
     * The number that selects the picture of the position.
     *
     * @public
     * @readonly
     */
    readonly positionNumber: number;

    /**
     * The printed number.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The name of the product or service.
     *
     * @public
     * @readonly
     */
    readonly title: string;

    /**
     * The lines of the description.
     *
     * @public
     * @readonly
     */
    readonly description: readonly string[];

    /**
     * The quantity with its unit.
     *
     * @public
     * @readonly
     */
    readonly quantity: string;

    /**
     * The price of one unit.
     *
     * @public
     * @readonly
     */
    readonly unitPrice: string;

    /**
     * The price of the whole position.
     *
     * @public
     * @readonly
     */
    readonly total: string;

    /**
     * The total in cents, carried over at a page break.
     *
     * @public
     * @readonly
     */
    readonly amount: number;
}
