import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The list of all products with its search, filters and order.
 *
 * @public
 */
export class ProductListingIntl extends ElementIntlBase {
    // #region Fields

    public all = 'All';
    public oneItem = '1 item';
    /** `{0}` is the number of products. */
    public items = '{0} items';
    public nothingFound = 'We found nothing for this';
    public nothingFoundHint = 'Remove a filter or simply ask us.';
    public filters = 'Filters';
    public resetFilters = 'Reset filters';
    public onDisplayIn = 'On display in';
    public width = 'Width';
    public height = 'Height';
    public depth = 'Depth';
    public energyClass = 'Energy class';
    public sort = 'Sort';
    public newestFirst = 'Newest first';
    public byName = 'By name';
    public byPower = 'By heat output';
    public byPrice = 'By price';
    public compare = 'Compare';
    /** `{0}` is the number of chosen products. */
    public viewComparison = 'Compare ({0})';
    /** `{0}` is the number of chosen products, `{1}` the most that can be compared. */
    public chosen = '{0} of {1} chosen';
    public chooseAnother = 'Tick one more to compare.';
    public clearComparison = 'Clear selection';
    public pages = 'Pages';
    /** `{0}` is the current page, `{1}` the number of pages. */
    public page = 'Page {0} of {1}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
