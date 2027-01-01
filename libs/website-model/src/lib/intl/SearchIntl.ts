import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * What the website tells search engines about a page without own words.
 *
 * @public
 */
export class SearchIntl extends ElementIntlBase {
    // #region Fields

    public home = 'Stoves and fireplaces';
    /** The name of a page and the places of the organization. */
    public inPlace = '{0} in {1}';
    public homeDescription = 'Stoves and fireplaces, advice and service.';
    public productsDescription = 'Stoves and fireplaces with heat output, dimensions and pictures.';
    public finderDescription = 'Find the right stove, compare models and save your favorites.';
    public exhibitionDescription = 'These stoves are on display at our locations.';
    public sitesDescription = 'Addresses, opening hours and directions.';
    public teamDescription = 'Meet the people who advise you.';
    public projectsDescription = "Stoves and fireplaces we installed at our customers' homes.";
    public guideDescription = 'Tips about stoves, fireplaces and heating with wood.';
    public serviceDescription = 'What we do for you around stoves and fireplaces.';
    public contactDescription = 'How to reach us by phone, by email and on site.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
