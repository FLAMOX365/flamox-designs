// #region Imports

import type { IBookedAppointment } from './IBookedAppointment.js';
import type { IBookingAdvisor } from './IBookingAdvisor.js';
import type { IBookingBrand } from './IBookingBrand.js';
import type { IBookingDay } from './IBookingDay.js';
import type { IBookingDesign } from './IBookingDesign.js';
import type { IBookingProduct } from './IBookingProduct.js';
import type { IBookingTopic } from './IBookingTopic.js';
import type { IBookingTrust } from './IBookingTrust.js';

// #endregion

/**
 * The state of a page.
 *
 * @public
 */
export type BookingPageState = 'loading' | 'unavailable' | 'form' | 'booked';

/**
 * A step of a booking.
 *
 * @public
 */
export type BookingStep = 'topic' | 'time' | 'contact';

/**
 * The state of the free times.
 *
 * @public
 */
export type BookingSlotsState = 'loading' | 'ready' | 'failed';

/**
 * Everything a booking page shows apart from the answers of the customer, which live in the form.
 *
 * @public
 */
export interface IBookingPage {
    readonly state: BookingPageState;
    readonly step: BookingStep;
    readonly design: IBookingDesign;
    /** The organization; without one the page does not know yet whom it belongs to. */
    readonly brand: IBookingBrand | null;
    /** The language of the visitor, for example `de-DE`. */
    readonly locale: string;
    readonly timeZone: string | undefined;
    /** The person of a personal page. There the person is settled, so topic and time share the first step. */
    readonly person: IBookingAdvisor | null;
    /** The address in the head of the page. */
    readonly address: string;
    readonly topics: readonly IBookingTopic[];
    /** The people who advise on the chosen topic. */
    readonly advisors: readonly IBookingAdvisor[];
    readonly slots: BookingSlotsState;
    readonly days: readonly IBookingDay[];
    /** Whether somebody else took the chosen time while the customer was still typing. */
    readonly isTimeTaken: boolean;
    /** The products the customer brought along. */
    readonly products: readonly IBookingProduct[];
    /** Whether the page asks for a product. */
    readonly asksForProduct: boolean;
    readonly isSubmitting: boolean;
    /** The message about a failed booking, in the language of the visitor. */
    readonly error: string;
    readonly booked: IBookedAppointment | null;
    readonly trust: IBookingTrust | null;
}
