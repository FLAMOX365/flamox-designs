import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The quick info below the opening image: opening hours, phone and appointment.
 *
 * @public
 */
export class QuickFactsIntl extends ElementIntlBase {
    // #region Fields

    /** Stands above today's opening hours. */
    public open = 'Open';
    /** Stands above the phone number. */
    public call = 'Call us';
    /** Stands above `book`. */
    public advice = 'Advice';
    public book = 'Book an appointment online';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
