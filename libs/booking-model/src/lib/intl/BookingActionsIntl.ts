import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The buttons of the booking pages.
 *
 * @public
 */
export class BookingActionsIntl extends ElementIntlBase {
    // #region Fields

    public addToCalendar = 'Add to my calendar';
    public back = 'Back';
    public book = 'Book appointment';
    public cancel = 'Cancel appointment';
    public otherAdvisor = 'Choose someone else';
    public planRoute = 'Plan your route';
    public request = 'Request appointment';
    public reschedule = 'Move appointment';
    public restart = 'Book another appointment';
    public retry = 'Try again';
    public toContact = 'Continue to your details';
    public toTime = 'Continue to the time';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
