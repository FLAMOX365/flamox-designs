// #region Imports

import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

// #endregion

/**
 * Describes the pictures a new website starts with for visitors who cannot see them.
 *
 * @public
 */
export class PicturesIntl extends ElementIntlBase {
    // #region Fields

    public building = 'Stove shop in the evening with lit windows';
    public countryHouse = 'Brick fireplace in a country house';
    public darkStone = 'Wide fireplace in a wall of dark stone';
    public day = 'Soapstone stove in a bright living room';
    public evening = 'Evening by the stove';
    public exhibition = 'Showroom with several stoves';
    public flame = 'Fire up close';
    public loft = 'Loft with a panoramic fire';
    public newBuilding = 'White pellet stove in a new building';
    public plan = 'Floor plan with a stove drawn in';
    public reading = 'Reading by the stove in the evening';
    public wood = 'Stacked wood';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
