// #region Imports

import { z } from 'zod';
import { designs } from '../designs/designs.js';
import { fonts } from '../fonts/fonts.js';
import { appearanceOptions } from './appearanceOptions.js';
import { cornerOptions } from './cornerOptions.js';
import { groundOptions } from './groundOptions.js';
import { headingColorOptions } from './headingColorOptions.js';
import { spacingOptions } from './spacingOptions.js';

// #endregion

const oneOf = <TId extends string>(options: readonly { readonly id: TId }[]) => z.enum(options.map(({ id }) => id));
const color = z
    .string()
    .regex(/^#[0-9A-F]{6}$/u)
    .nullable();

/**
 * The shared look as an assistant answers it. Unlike the stored settings it names every choice, so the assistant cannot invent one. It never becomes part of an interface of an application.
 *
 * @public
 */
export const designSuggestionShape = Object.freeze({
    design: oneOf(designs),
    mainColor: color,
    secondColor: color,
    headingFont: oneOf(fonts),
    textFont: oneOf(fonts),
    corners: oneOf(cornerOptions),
    spacing: oneOf(spacingOptions),
    appearance: oneOf(appearanceOptions),
    ground: oneOf(groundOptions),
    headingColor: oneOf(headingColorOptions),
});
