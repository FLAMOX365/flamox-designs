import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The button that uses the location of the visitor.
 *
 * @public
 */
export class LocationIntl extends ElementIntlBase {
    // #region Fields

    public use = 'Use my location';
    public clear = 'Clear input';
    public searching = 'Finding your location …';
    public found = 'Your postcode is filled in';
    public unavailable = 'Your location is not available right now. Just type your postcode in.';
    public timeout = 'That took too long. Try again or type your postcode in.';
    public noPostcode = 'We know no postcode for your location. Just type it in.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
