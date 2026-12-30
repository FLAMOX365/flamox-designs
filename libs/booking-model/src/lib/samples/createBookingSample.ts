// #region Imports

import type { IBookedAppointment } from '../page/IBookedAppointment.js';
import type { IBookingAdvisor } from '../page/IBookingAdvisor.js';
import type { IBookingBrand } from '../page/IBookingBrand.js';
import type { IBookingDay } from '../page/IBookingDay.js';
import type { IBookingDesign } from '../page/IBookingDesign.js';
import type { IBookingPage } from '../page/IBookingPage.js';
import type { BookingText } from '../texts/BookingText.js';
import type { BookingSampleView } from './bookingSampleViews.js';

// #endregion

const topics = ['showroom', 'visit', 'video'] as const;
const team = [1, 2, 3, 4, 5, 6] as const;
const quotes = [1, 2, 3] as const;

const durationMinutes = 45;
const freeDays = 14;
/** The free starts of a day in minutes after midnight, in the zone of the sample. */
const freeStarts = [600, 660, 840, 930] as const;

/** The invented free times: every working day of the next two weeks. */
const createDays = (now: Date): readonly IBookingDay[] =>
    Array.from({ length: freeDays }, (_, index) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1 + index)))
        .filter((day) => day.getUTCDay() % 6 !== 0)
        .map((day) => ({
            day: day.toISOString().slice(0, 10),
            startsAt: freeStarts.map((minutes) => new Date(day.getTime() + minutes * 60_000).toISOString()),
        }));

/** The appointment the invented customer has just booked. */
const createAppointment = (startsAt: string, advisor: IBookingAdvisor, text: BookingText): IBookedAppointment => ({
    status: 'CONFIRMED',
    topic: text('sample.topics.showroom'),
    advisor,
    startsAt,
    endsAt: new Date(Date.parse(startsAt) + durationMinutes * 60_000).toISOString(),
    timeZone: 'UTC',
    email: 'name@example.com',
    address: text('sample.place'),
    phone: null,
    preparation: [],
    canChange: true,
    canReschedule: true,
    hasRoute: true,
});

/**
 * Creates a booking page with invented content, so that a preview or a showcase draws the real page.
 *
 * @public
 * @param design - The look to show.
 * @param brand - The organization to show.
 * @param locale - The language for days and times.
 * @param text - Writes the invented texts.
 * @param view - The page to show.
 * @param now - The current time.
 * @returns The page.
 */
export function createBookingSample(
    design: IBookingDesign,
    brand: IBookingBrand,
    locale: string,
    text: BookingText,
    view: BookingSampleView = 'topic',
    now = new Date(),
): IBookingPage {
    const days = createDays(now);
    const advisors = team.map((id) => ({ id, name: text(`sample.team.${id}`), role: text('sample.role'), avatarUrl: null }));
    const [startsAt] = days.flatMap((day) => day.startsAt);
    const [advisor] = advisors;
    const isBooked = view === 'booked';
    return {
        state: isBooked ? 'booked' : 'form',
        step: isBooked ? 'contact' : view,
        design,
        brand,
        locale,
        timeZone: 'UTC',
        person: null,
        address: text('sample.place'),
        topics: topics.map((id) => ({
            id,
            name: text(`sample.topics.${id}`),
            description: null,
            durationMinutes,
            atCustomer: id === 'visit',
            locationName: null,
            requiresConfirmation: false,
        })),
        advisors,
        slots: 'ready',
        days,
        isTimeTaken: false,
        products: [],
        asksForProduct: false,
        isSubmitting: false,
        error: '',
        booked: isBooked && startsAt !== undefined && advisor !== undefined ? createAppointment(startsAt, advisor, text) : null,
        trust: {
            rating: { average: 4.7, answerCount: 23 },
            quotes: quotes.slice(0, design.settings.quoteCount).map((id) => ({ text: text(`sample.quotes.${id}`), average: 5 - (id - 1) * 0.3 })),
            awards: [
                { kind: 'MASTER_BUSINESS', title: text('sample.awards.master'), logoUrl: null, icon: 'medal', color: null },
                { kind: 'ASSOCIATION_MEMBER', title: text('sample.awards.association'), logoUrl: null, icon: 'handshake', color: null },
            ],
        },
    };
}
