import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The invented content of a preview.
 *
 * @public
 */
export class BookingSampleIntl extends ElementIntlBase {
    // #region Fields

    public awardAssociation = 'Trade association member';
    public awardMaster = 'Master craftsman business';
    public place = 'Showroom, Main Street 12';
    public quote1 = 'Great advice, everything worked right away.';
    public quote2 = 'On time, friendly and tidy work.';
    public quote3 = 'Happy to come back, booking was so easy.';
    public role = 'Stove and fireplace advice';
    public person1 = 'Emma Carter';
    public person2 = 'Jack Wilson';
    public person3 = 'Mia Turner';
    public person4 = 'Tom Baker';
    public person5 = 'Sarah Hughes';
    public person6 = 'Daniel Wood';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
