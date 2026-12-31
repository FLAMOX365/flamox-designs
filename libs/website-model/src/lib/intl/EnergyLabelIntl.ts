import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The energy label of a product.
 *
 * @public
 */
export class EnergyLabelIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Energy label';
    /** `{0}` is the product, `{1}` its energy class. */
    public scale = '{0} is in class {1}. The scale runs from A++ to G.';
    public dataSheet = 'Download the data sheet';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
