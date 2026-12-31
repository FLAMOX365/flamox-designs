import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The opening hours of a site.
 *
 * @public
 */
export class SiteHoursIntl extends ElementIntlBase {
    // #region Fields

    public closed = 'Closed';
    public closedDays = 'We are closed on these days';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
