import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The area with the location.
 *
 * @public
 */
export class EmailPlaceIntl extends ElementIntlBase {
    // #region Fields

    public title = 'How to find us';
    public route = 'Show route';
    public openingHours = 'Opening hours';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
