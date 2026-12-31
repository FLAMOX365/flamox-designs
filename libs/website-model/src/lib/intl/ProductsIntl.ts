import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A section with products.
 *
 * @public
 */
export class ProductsIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Stoves';
    public next = 'Next stoves';
    public previous = 'Previous stoves';
    public discover = 'Discover models';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
