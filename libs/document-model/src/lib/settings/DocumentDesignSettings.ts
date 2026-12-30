// #region Imports

import { designLookShape, shippedFonts } from '@flamox365/design-model';
import { z } from 'zod';
import { documentSurfaces } from './documentSurfaces.js';

// #endregion

// A PDF embeds its fonts, so only shipped ones are allowed. The result type stays `string`: a stored font may be newer than the installed directory.
const shippedFont = z
    .string()
    .refine((id): boolean => shippedFonts.some((font) => font.id === id), { error: 'Unknown font.' })
    .meta({ description: 'Identifier of a shipped font from the directory of designs.' });

/**
 * Checks the look of all documents of one organization. It has the properties that every medium shares, except the choice between light and dark: a page is always light.
 *
 * @public
 */
export const documentDesignSettingsSchema = z
    .strictObject(designLookShape)
    .omit({ appearance: true })
    .extend({
        headingFont: shippedFont,
        textFont: shippedFont,
        surface: z.enum(documentSurfaces).meta({ description: 'The surfaces in the main color. PRINT keeps every surface light to save toner.' }),
        showImage: z.boolean(),
        imageId: z.uuid().nullable().meta({ description: 'Uploaded picture of the head; shown only with showImage.' }),
        imageOnInvoices: z.boolean().meta({ description: 'Shows the picture on invoices and reminders as well.' }),
        showLogo: z.boolean(),
        lightLogoId: z.uuid().nullable().meta({ description: 'Uploaded light logo for colored surfaces; without it the logo gets a plate.' }),
        showCover: z.boolean().meta({ description: 'Adds a cover page to offers.' }),
        showProductImages: z.boolean().meta({ description: 'Pictures in offers and order confirmations.' }),
        showMarks: z.boolean().meta({ description: 'Fold and punch marks on the first page.' }),
        showContact: z.boolean(),
        showSteps: z.boolean(),
        showRating: z.boolean(),
        showQuote: z.boolean(),
        showAwards: z.boolean(),
        showPlace: z.boolean(),
        showPaymentCode: z.boolean(),
    })
    .meta({ id: 'DocumentDesignSettings' });

/**
 * The look of all documents of one organization.
 *
 * @public
 */
export type DocumentDesignSettings = z.output<typeof documentDesignSettingsSchema>;
