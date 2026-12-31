import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A single product in a list.
 *
 * @public
 */
export class ProductCardIntl extends ElementIntlBase {
    // #region Fields

    public isNew = 'New';
    /** `{0}` is the energy class. */
    public energyClass = 'Energy efficiency class {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
