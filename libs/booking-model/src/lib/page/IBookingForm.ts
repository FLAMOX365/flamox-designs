// #region Imports

import type { BookingSalutation } from './BookingSalutation.js';

// #endregion

/**
 * Everything a customer chooses and enters. The application owns the form and its rules, the page binds its fields.
 *
 * @public
 */
export interface IBookingForm {
    topicId: string;
    /** The advisor, or `anyAdvisor` when whoever is free first takes the appointment. */
    advisorId: string;
    startsAt: string;
    salutation: BookingSalutation | '';
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    streetNumber: string;
    postalCode: string;
    city: string;
    countryCode: string;
    /** The product the customer names on the page itself. */
    product: string;
    message: string;
}
