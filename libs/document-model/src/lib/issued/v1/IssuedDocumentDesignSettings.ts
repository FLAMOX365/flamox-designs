// #region Imports

import { z } from 'zod';
import { issuedDocumentFonts } from './issuedDocumentFonts.js';
import { issuedDocumentLayouts } from './issuedDocumentLayouts.js';

// #endregion

/**
 * Checks the settings of sealed designs with the schema version 1. Issued documents contain this form, so it never changes.
 *
 * @public
 */
export const issuedDocumentDesignSettingsSchema = z.strictObject({
    layout: z.enum(issuedDocumentLayouts),
    brandColor: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/u)
        .nullable(),
    surface: z.enum(['SOLID', 'GRADIENT', 'PRINT']),
    showImage: z.boolean(),
    imageId: z.uuid().nullable(),
    imageOnInvoices: z.boolean(),
    font: z.enum(issuedDocumentFonts),
    corners: z.enum(['SQUARE', 'SOFT', 'ROUND']),
    showLogo: z.boolean(),
    lightLogoId: z.uuid().nullable(),
    showCover: z.boolean(),
    showProductImages: z.boolean(),
    showMarks: z.boolean(),
    showContact: z.boolean(),
    showSteps: z.boolean(),
    showRating: z.boolean(),
    showQuote: z.boolean(),
    showAwards: z.boolean(),
    showPlace: z.boolean(),
    showPaymentCode: z.boolean(),
});

/**
 * The settings of sealed designs with the schema version 1.
 *
 * @public
 */
export type IssuedDocumentDesignSettings = z.output<typeof issuedDocumentDesignSettingsSchema>;
