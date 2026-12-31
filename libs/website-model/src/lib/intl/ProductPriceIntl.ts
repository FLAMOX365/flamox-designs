import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The price of a product.
 *
 * @public
 */
export class ProductPriceIntl extends ElementIntlBase {
    // #region Fields

    public onRequest = 'Price on request';
    /** `{0}` is the lowest price. */
    public from = 'from {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
