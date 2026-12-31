import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The table with the positions.
 *
 * @public
 */
export class DocumentPositionsIntl extends ElementIntlBase {
    // #region Fields

    /** The column with the number of a position. */
    public position = 'No.';
    /** The column with the text of a position. */
    public service = 'Description';
    public quantity = 'Quantity';
    /** The column with the price of one piece. A document may bring its own title. */
    public unitPrice = 'Unit price';
    /** The column with the amount of a position. A document may bring its own title. */
    public amount = 'Total';
    /** The amount that comes from the page before. `{0}` is the number of that page. */
    public carriedFrom = 'Carried over from page {0}';
    /** The amount that continues on the next page. `{0}` is the number of that page. */
    public carriedTo = 'Carried over to page {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
