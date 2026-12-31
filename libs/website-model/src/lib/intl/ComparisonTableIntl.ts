import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A table that compares services.
 *
 * @public
 */
export class ComparisonTableIntl extends ElementIntlBase {
    // #region Fields

    public services = 'Services';
    /** A cell with this word shows a symbol. */
    public yes = 'Yes';
    /** A cell with this word shows a symbol. */
    public no = 'No';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
