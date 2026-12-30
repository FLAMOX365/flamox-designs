// #region Imports

import type { DesignTemplateId } from '@flamox365/design-model';
import type { EmailDesignSettings } from '../settings/EmailDesignSettings.js';

// #endregion

/**
 * What a template shows in an email. The look is not part of it.
 *
 * @public
 */
export type EmailTemplateContent = Pick<
    EmailDesignSettings,
    'surface' | 'showImage' | 'showLogo' | 'showContact' | 'showSteps' | 'showRating' | 'showQuote' | 'showAwards' | 'showPlace' | 'showSocial'
>;

const content = (parts: Partial<EmailTemplateContent>): EmailTemplateContent =>
    Object.freeze({
        surface: 'SOLID',
        showImage: true,
        showLogo: true,
        showContact: true,
        showSteps: false,
        showRating: false,
        showQuote: false,
        showAwards: false,
        showPlace: false,
        showSocial: false,
        ...parts,
    });

/**
 * Every template as an email.
 *
 * @public
 */
export const emailTemplates: Readonly<Record<DesignTemplateId, EmailTemplateContent>> = Object.freeze({
    studio: content({ showSteps: true, showRating: true, showPlace: true, showSocial: true }),
    'business-card': content({ showSocial: true }),
    exhibition: content({ showAwards: true, showPlace: true, showSocial: true }),
    craft: content({ showSteps: true, showAwards: true }),
    sites: content({ showPlace: true, showSocial: true }),
    premium: content({ showQuote: true }),
    'stove-house': content({ showSteps: true, showRating: true, showQuote: true, showPlace: true }),
});
