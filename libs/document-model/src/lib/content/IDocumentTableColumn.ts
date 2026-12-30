/**
 * A column of a table.
 *
 * @public
 */
export interface IDocumentTableColumn {
    /**
     * The title of the column.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The share of the width in relation to the other columns.
     *
     * @public
     * @readonly
     */
    readonly width?: number;

    /**
     * The side on which the texts line up. Without a value it is the left one.
     *
     * @public
     * @readonly
     */
    readonly align?: 'left' | 'right';
}
