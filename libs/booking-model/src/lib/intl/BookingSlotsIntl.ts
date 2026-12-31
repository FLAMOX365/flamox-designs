import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The choice of a free time.
 *
 * @public
 */
export class BookingSlotsIntl extends ElementIntlBase {
    // #region Fields

    public afternoon = 'Afternoon';
    public day = 'Choose a day';
    /** `{0}` is the person. */
    public emptyAdvisor = '{0} has no free time right now';
    public emptyAdvisorText = 'See who else has time for you, or try again in a few days.';
    public emptyAnybody = 'Nothing is free right now';
    public emptyText = 'Try again in a few days or simply give us a call.';
    public failedText = 'Try again in a moment.';
    public failedTitle = "The free times aren't loading right now";
    /** `{0}` is the day. */
    public freeOn = 'Free times on {0}';
    public morning = 'Morning';
    public nextWeek = 'Show later days';
    public previousWeek = 'Show earlier days';
    /** `{0}` is the day, `{1}` the time. */
    public freeFrom = 'Free from {0}, {1}';
    public nothingFree = 'Nothing free right now';
    public searching = 'Looking for free times …';
    public unavailable = "Free times can't be loaded right now";
    public takenText = 'Someone was a moment faster. Your details are still here – just pick another time.';
    public takenTitle = 'This time has just been taken';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
