// #region Imports

import { defaultDesignLook, type ShippedFontId } from '@flamox365/design-model';
import type { DocumentDesignSettings } from './DocumentDesignSettings.js';

// #endregion

const font: ShippedFontId = 'manrope';

/**
 * The look of documents for which nobody chose anything.
 *
 * @public
 */
export const defaultDocumentDesign: DocumentDesignSettings = Object.freeze({
    design: defaultDesignLook.design,
    mainColor: defaultDesignLook.mainColor,
    secondColor: defaultDesignLook.secondColor,
    headingFont: font,
    textFont: font,
    corners: defaultDesignLook.corners,
    spacing: defaultDesignLook.spacing,
    ground: defaultDesignLook.ground,
    headingColor: defaultDesignLook.headingColor,
    surface: 'SOLID',
    showImage: false,
    imageId: null,
    imageOnInvoices: false,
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
});
