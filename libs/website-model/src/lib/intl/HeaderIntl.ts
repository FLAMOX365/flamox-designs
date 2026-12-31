import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The menu at the top of every page.
 *
 * @public
 */
export class HeaderIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the phone number. */
    public call = 'Call: {0}';
    public mainMenu = 'Main menu';
    public menu = 'Menu';
    /** Opens the pages that do not fit into the menu. */
    public more = 'More';
    public search = 'Search stoves';
    public searchPlaceholder = 'Search stove or brand';
    /** `{0}` is the name of the organization. */
    public homePage = '{0}, home page';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
