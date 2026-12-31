import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The sites that display a product.
 *
 * @public
 */
export class ProductLocationsIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` names the sites. */
    public onDisplay = 'On display: {0}';
    /** `{0}` is the last day of the exhibition. */
    public until = 'Until {0}';
    /** `{0}` is the day. */
    public lastChecked = 'Last checked on {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
