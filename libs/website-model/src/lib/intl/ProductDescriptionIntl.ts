import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The description of a product.
 *
 * @public
 */
export class ProductDescriptionIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Description';
    public full = 'Full description';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
