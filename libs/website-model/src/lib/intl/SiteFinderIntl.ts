import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The search for the nearest site.
 *
 * @public
 */
export class SiteFinderIntl extends ElementIntlBase {
    // #region Fields

    public postcode = 'Your postcode';
    public find = 'Find a studio';
    public placeholder = 'Your closest studio will appear here.';
    public closest = 'Closest to you';
    /** `{0}` is the distance. */
    public distance = 'About {0} km as the crow flies';
    public incompletePostcode = 'Enter your full postcode.';
    public nothingFound = 'We found nothing for this postcode. Please check it again.';
    /** `{0}` names the source. */
    public source = 'Postcodes by {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
