import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The end of every page.
 *
 * @public
 */
export class FooterIntl extends ElementIntlBase {
    // #region Fields

    public discover = 'Discover';
    /** `{0}` is the name of the site. */
    public openIn = 'Open in {0}';
    public nearby = 'Stoves near you';
    public privacySettings = 'Privacy settings';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
