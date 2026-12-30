// #region Imports

import type { DesignTemplateId } from '@flamox365/design-model';
import type { DocumentDesignSettings } from '../settings/DocumentDesignSettings.js';

// #endregion

/**
 * What a template shows in a document. The look is not part of it.
 *
 * @public
 */
export type DocumentTemplateContent = Pick<
    DocumentDesignSettings,
    | 'surface'
    | 'showImage'
    | 'showLogo'
    | 'showCover'
    | 'showProductImages'
    | 'showContact'
    | 'showSteps'
    | 'showRating'
    | 'showQuote'
    | 'showAwards'
    | 'showPlace'
>;

const content = (parts: Partial<DocumentTemplateContent>): DocumentTemplateContent =>
    Object.freeze({
        surface: 'SOLID',
        showImage: true,
        showLogo: true,
        showCover: false,
        showProductImages: true,
        showContact: true,
        showSteps: false,
        showRating: false,
        showQuote: false,
        showAwards: false,
        showPlace: false,
        ...parts,
    });

/**
 * Every template as a document.
 *
 * @public
 */
export const documentTemplates: Readonly<Record<DesignTemplateId, DocumentTemplateContent>> = Object.freeze({
    studio: content({ showCover: true, showSteps: true, showRating: true, showPlace: true }),
    'business-card': content({ surface: 'PRINT', showProductImages: false }),
    exhibition: content({ showAwards: true, showPlace: true }),
    craft: content({ showProductImages: false, showSteps: true, showAwards: true }),
    sites: content({ showPlace: true }),
    premium: content({ showCover: true, showQuote: true }),
    'stove-house': content({ showSteps: true, showRating: true, showQuote: true, showPlace: true }),
});
