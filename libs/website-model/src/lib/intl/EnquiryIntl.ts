import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The enquiry form.
 *
 * @public
 */
export class EnquiryIntl extends ElementIntlBase {
    // #region Fields

    public kind = 'Kind of enquiry';
    public offer = 'Quote';
    public availability = 'Availability';
    public service = 'Service';
    public general = 'General question';
    public stepStove = 'Step 1 of 3: Your stove';
    public stepRequest = 'Step 2 of 3: What you need';
    public stepContact = 'Step 3 of 3: How we reach you';
    public stove = 'Which stove?';
    public undecided = 'Not sure yet';
    public model = 'Model of your stove';
    public topic = 'What is it about?';
    public maintenance = 'Maintenance';
    public fault = 'Fault';
    public sparePart = 'Spare part';
    public problem = 'What happened?';
    public site = 'At which location?';
    /** `{0}` is the product, `{1}` the chosen version. */
    public selection = 'Your selection for {0}: {1}';
    public name = 'Your name';
    public email = 'Email';
    public postcode = 'Postcode';
    public message = 'Your message';
    public agreement = 'You may use my details to answer me.';
    /** The link to the privacy policy follows. */
    public privacyLead = 'Read more under';
    public back = 'Back';
    public next = 'Next';
    public send = 'Send enquiry';
    public sent = 'Thanks, we got your enquiry';
    public sentHint = 'We will get back to you as soon as we can.';
    public another = 'Write another enquiry';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
