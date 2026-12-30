// #region Imports

import { designLookShape } from '@flamox365/design-model';
import { z } from 'zod';
import { emailSurfaces } from './emailSurfaces.js';

// #endregion

/**
 * Checks the look of all emails of one sender: the look every medium shares and what only an email has. The shared choices are plain texts for a client, because an update of the directory adds further ones.
 *
 * @public
 */
export const emailDesignSettingsSchema = z
    .strictObject({
        ...designLookShape,
        surface: z.enum(emailSurfaces),
        showImage: z.boolean(),
        imageId: z.uuid().nullable().meta({ description: 'Uploaded header picture; shown only with showImage.' }),
        showLogo: z.boolean(),
        lightLogoId: z.uuid().nullable().meta({ description: 'Uploaded light logo for dark and colored surfaces; without it the logo gets a plate.' }),
        showContact: z.boolean(),
        showSteps: z.boolean(),
        showRating: z.boolean(),
        showQuote: z.boolean(),
        showAwards: z.boolean(),
        showPlace: z.boolean(),
        showSocial: z.boolean(),
    })
    .meta({ id: 'EmailDesignSettings' });

/**
 * The look of all emails of one sender.
 *
 * @public
 */
export type EmailDesignSettings = z.output<typeof emailDesignSettingsSchema>;
