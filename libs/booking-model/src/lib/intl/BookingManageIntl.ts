import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The page on which customers manage their appointment.
 *
 * @public
 */
export class BookingManageIntl extends ElementIntlBase {
    // #region Fields

    public hero = 'Everything about your appointment at a glance.';
    public rescheduleText = 'Pick another free time. Your current appointment stays until you confirm.';
    public rescheduleTitle = 'When suits you better?';
    /** `{0}` is the phone number. */
    public tooLatePhone = "You can't change anything online any more. Just give us a call: {0}";
    public tooLateText = "You can't change anything online any more. Just contact us directly.";
    public unavailableText = 'Check the link in your email or simply give us a call.';
    public unavailableTitle = "We can't find this appointment";

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
