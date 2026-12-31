import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The questions that lead to a fitting product.
 *
 * @public
 */
export class ProductFinderIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the current question, `{1}` the number of questions. */
    public progress = 'Question {0} of {1}';
    public matches = 'These stoves are a good match';
    public restart = 'Start again';
    public roomSize = 'How big is the room?';
    public roomSizeSmall = 'Up to 40 m²';
    public roomSizeMedium = '40 to 80 m²';
    public roomSizeLarge = 'Over 80 m²';
    public fuel = 'What would you like to heat with?';
    public fuelWood = 'Wood';
    public fuelPellets = 'Pellets';
    public notSure = 'I do not know yet';
    public wish = 'What matters most to you?';
    public wishBigFire = 'A big fire';
    public wishLongWarmth = 'Long-lasting warmth';
    public wishLittleSpace = 'Little space';
    public building = 'Where will the stove stand?';
    public buildingNew = 'New building';
    public buildingOld = 'Older building';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
