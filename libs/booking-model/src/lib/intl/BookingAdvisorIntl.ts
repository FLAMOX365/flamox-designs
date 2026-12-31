import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The choice of the person who advises.
 *
 * @public
 */
export class BookingAdvisorIntl extends ElementIntlBase {
    // #region Fields

    public label = 'Who should advise you?';
    public next = 'Show more people';
    public previous = 'Show previous people';
    /** `{0}` is the first, `{1}` the last shown person and `{2}` their number. */
    public range = '{0}–{1} of {2}';
    public role = 'Advice';
    public anybodyHint = 'Whoever is free first';
    public anybody = 'Anyone';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
