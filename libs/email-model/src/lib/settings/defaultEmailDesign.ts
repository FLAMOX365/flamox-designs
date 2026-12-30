// #region Imports

import { defaultDesignLook, type FontId } from '@flamox365/design-model';
import type { EmailDesignSettings } from './EmailDesignSettings.js';

// #endregion

const font: FontId = 'manrope';

/**
 * The look of emails for which nobody chose anything.
 *
 * @public
 */
export const defaultEmailDesign: EmailDesignSettings = Object.freeze({
    ...defaultDesignLook,
    headingFont: font,
    textFont: font,
    surface: 'SOLID',
    showImage: false,
    imageId: null,
    showLogo: true,
    lightLogoId: null,
    showContact: false,
    showSteps: false,
    showRating: false,
    showQuote: false,
    showAwards: false,
    showPlace: false,
    showSocial: false,
});
