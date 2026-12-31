import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The technical data of a product, also in the comparison.
 *
 * @public
 */
export class ProductDataIntl extends ElementIntlBase {
    // #region Fields

    public type = 'Type';
    public brand = 'Brand';
    public series = 'Series';
    /** `{0}` is the group a brand belongs to. */
    public partOf = 'part of {0}';
    public price = 'Price';
    public power = 'Heat output';
    public efficiency = 'Efficiency';
    public dimensions = 'Dimensions';
    public widthHeightDepth = 'Width, height, depth';
    public weight = 'Weight';
    public flue = 'Flue pipe';
    public glass = 'Glass';
    public firebox = 'Firebox';
    public features = 'Features';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
