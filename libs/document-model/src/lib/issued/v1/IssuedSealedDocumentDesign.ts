// #region Imports

import { z } from 'zod';
import { sealedDocumentImageSchema } from '../../sealed/SealedDocumentImage.js';
import { issuedDocumentDesignSettingsSchema } from './IssuedDocumentDesignSettings.js';

// #endregion

/**
 * Checks a sealed design with the schema version 1. Issued documents contain this form, so it never changes.
 *
 * @public
 */
export const issuedSealedDocumentDesignSchema = z.strictObject({
    schemaVersion: z.literal(1),
    // The published version of the organization; `null` is the standard design.
    designVersion: z.number().int().positive().nullable(),
    settings: issuedDocumentDesignSettingsSchema,
    // The effective color as #RRGGBB; `null` is the neutral default.
    brandColor: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/u)
        .nullable(),
    logo: sealedDocumentImageSchema.nullable(),
    lightLogo: sealedDocumentImageSchema.nullable(),
    areas: z.strictObject({
        portrait: sealedDocumentImageSchema.nullable(),
        rating: z.strictObject({ average: z.number().min(1).max(5), count: z.number().int().positive() }).nullable(),
        quote: z.string().min(1).max(1000).nullable(),
        awards: z.array(z.strictObject({ title: z.string().min(1).max(200), image: sealedDocumentImageSchema.nullable() })).max(3),
        place: z
            .strictObject({
                name: z.string().min(1).max(200),
                addressLines: z.array(z.string().max(300)).max(4),
                openingHours: z.array(z.string().max(300)).max(10),
            })
            .nullable(),
    }),
    // The pictures of the positions by their position number.
    productImages: z.array(z.strictObject({ positionNumber: z.number().int().positive(), image: sealedDocumentImageSchema })),
});

/**
 * A sealed design with the schema version 1.
 *
 * @public
 */
export type IssuedSealedDocumentDesign = z.output<typeof issuedSealedDocumentDesignSchema>;
