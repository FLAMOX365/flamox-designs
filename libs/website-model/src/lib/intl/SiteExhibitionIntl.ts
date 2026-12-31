import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The products a site displays.
 *
 * @public
 */
export class SiteExhibitionIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the number of products. */
    public showAll = 'All {0} stoves on display';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
