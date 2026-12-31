import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The area with the contact person.
 *
 * @public
 */
export class EmailContactIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Your contact';
    /** The link that writes to the contact person. */
    public write = 'Write an email';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
