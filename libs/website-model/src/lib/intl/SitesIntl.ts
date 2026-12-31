import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A section with sites.
 *
 * @public
 */
export class SitesIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Locations';
    public advisor = 'Advises you here';
    public open = 'To the location';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
