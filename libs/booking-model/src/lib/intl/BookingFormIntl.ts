import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The form for the details of the customer.
 *
 * @public
 */
export class BookingFormIntl extends ElementIntlBase {
    // #region Fields

    public city = 'Town';
    public email = 'Email';
    public firstName = 'First name';
    public lastName = 'Last name';
    public message = 'What should we know beforehand?';
    public phone = 'Phone';
    public postalCode = 'Postcode';
    public salutation = 'Salutation';
    public street = 'Street';
    public streetNumber = 'House number';
    public privacy = 'We use your details only to prepare your appointment and to reach you about it.';
    public product = 'Is there a product you already have in mind?';
    public products = 'What you want to talk about';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
