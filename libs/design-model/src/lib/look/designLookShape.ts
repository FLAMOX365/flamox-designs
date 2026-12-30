// #region Imports

import { z } from 'zod';
import { isDesignId } from '../designs/designs.js';
import { isFontId } from '../fonts/fonts.js';
import type { IDesignOption } from './IDesignOption.js';
import { appearanceOptions } from './appearanceOptions.js';
import { cornerOptions } from './cornerOptions.js';
import { groundOptions } from './groundOptions.js';
import { headingColorOptions } from './headingColorOptions.js';
import { spacingOptions } from './spacingOptions.js';

// #endregion

// Every choice is a plain text for a client, because an update of this package adds further ones. The result type stays `string` on purpose.
const oneOf = (options: readonly IDesignOption[], property: string) =>
    z
        .string()
        .refine((id): boolean => options.some((option) => option.id === id), { error: 'Unknown choice.' })
        .meta({ description: `Identifier of a choice for ${property} from the directory of designs.` });
const font = z
    .string()
    .refine((id): boolean => isFontId(id), { error: 'Unknown font.' })
    .meta({ description: 'Identifier of a font from the directory of designs.' });
const color = z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/u)
    .nullable();

/**
 * The properties every medium shares. A medium spreads them into its own schema, so the same choices look the same everywhere.
 *
 * @public
 */
export const designLookShape = Object.freeze({
    design: z
        .string()
        .refine((id): boolean => isDesignId(id), { error: 'Unknown design.' })
        .meta({ description: 'Identifier of a design from the directory of designs.' }),
    mainColor: color.meta({ description: 'Color as #RRGGBB; without one the color of the organization applies.' }),
    secondColor: color.meta({ description: 'Color as #RRGGBB; without one the main color applies.' }),
    headingFont: font,
    textFont: font,
    corners: oneOf(cornerOptions, 'the corners'),
    spacing: oneOf(spacingOptions, 'the spacing'),
    appearance: oneOf(appearanceOptions, 'light or dark'),
    ground: oneOf(groundOptions, 'the ground'),
    headingColor: oneOf(headingColorOptions, 'the color of the headings'),
});
