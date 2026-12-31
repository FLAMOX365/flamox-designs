import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * Pages that explain what went wrong.
 *
 * @public
 */
export class MessagesIntl extends ElementIntlBase {
    // #region Fields

    public toHomePage = 'To the home page';
    public call = 'Call';
    public writeEmail = 'Write an email';
    public notFoundTitle = 'This page does not exist';
    public notFoundText = 'Maybe it has moved. The home page leads you to everything we have to show.';
    public invalidTitle = 'Something is missing';
    public invalidText = 'Please go back and fill in name, email and message. What you wrote is still there.';
    public tooManyTitle = 'Those were many enquiries at once';
    public tooManyText = 'Please try again later or simply call us.';
    public unavailableTitle = 'Sorry, your enquiry did not reach us';
    public unavailableText = 'Go back and try again in a moment, or get in touch with us directly.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
