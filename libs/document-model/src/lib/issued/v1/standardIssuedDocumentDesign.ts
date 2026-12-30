// #region Imports

import type { IssuedSealedDocumentDesign } from './IssuedSealedDocumentDesign.js';

// #endregion

/**
 * The look of documents that were issued before designs were sealed. It never changes.
 *
 * @public
 */
export const standardIssuedDocumentDesign: IssuedSealedDocumentDesign = {
    schemaVersion: 1,
    designVersion: null,
    settings: {
        layout: 'STAGE',
        brandColor: null,
        surface: 'SOLID',
        showImage: false,
        imageId: null,
        imageOnInvoices: false,
        font: 'LAYOUT',
        corners: 'SOFT',
        showLogo: true,
        lightLogoId: null,
        showCover: false,
        showProductImages: false,
        showMarks: true,
        showContact: false,
        showSteps: false,
        showRating: false,
        showQuote: false,
        showAwards: false,
        showPlace: false,
        showPaymentCode: true,
    },
    brandColor: null,
    logo: null,
    lightLogo: null,
    areas: { portrait: null, rating: null, quote: null, awards: [], place: null },
    productImages: [],
};
