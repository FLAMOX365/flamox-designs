import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The question whether visits may be counted.
 *
 * @public
 */
export class ConsentIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Consent';
    public acceptAll = 'Accept all';
    public declineAll = 'Decline all';
    public yes = 'Yes, sure';
    public no = 'No, thanks';
    public choose = 'Choose individually';
    public selection = 'Selection';
    public saveSelection = 'Save selection';
    public countVisits = 'Count visits';
    public measureAdvertising = 'Measure advertising';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
