// #region Imports

import type { DesignTemplateId } from '@flamox365/design-model';
import type { BookingDesignSettings } from '../settings/bookingDesignSettingsSchema.js';

// #endregion

/**
 * What a template shows on a booking page. Texts, questions and the look are not part of it.
 *
 * @public
 */
export type BookingTemplateContent = Pick<
    BookingDesignSettings,
    'background' | 'showAdvisorPhoto' | 'showNextSlot' | 'showLogo' | 'showHowItWorks' | 'showRatings' | 'showQuotes' | 'showAwards' | 'showProducts'
>;

const content = (parts: Partial<BookingTemplateContent>): BookingTemplateContent =>
    Object.freeze({
        background: 'IMAGE',
        showAdvisorPhoto: true,
        showNextSlot: true,
        showLogo: true,
        showHowItWorks: false,
        showRatings: false,
        showQuotes: false,
        showAwards: false,
        showProducts: false,
        ...parts,
    });

/**
 * Every template as a booking page.
 *
 * @public
 */
export const bookingTemplates: Readonly<Record<DesignTemplateId, BookingTemplateContent>> = Object.freeze({
    studio: content({ showHowItWorks: true, showRatings: true, showProducts: true }),
    'business-card': content({}),
    exhibition: content({ showProducts: true, showAwards: true }),
    craft: content({ showHowItWorks: true, showAwards: true }),
    sites: content({ showHowItWorks: true }),
    premium: content({ showNextSlot: false, showQuotes: true }),
    'stove-house': content({ showHowItWorks: true, showRatings: true, showQuotes: true }),
});
