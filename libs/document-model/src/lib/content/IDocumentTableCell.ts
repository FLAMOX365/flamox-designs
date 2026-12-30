/**
 * A cell of a table.
 *
 * @public
 */
export interface IDocumentTableCell {
    /**
     * The text of the cell.
     *
     * @public
     * @readonly
     */
    readonly text: string;

    /**
     * A second, quieter line.
     *
     * @public
     * @readonly
     */
    readonly note?: string | null;

    /**
     * Whether the text is emphasized.
     *
     * @public
     * @readonly
     */
    readonly isStrong?: boolean;
}
