// #region Imports

import { defaultDesign } from '../designs/designs.js';
import { defaultFont } from '../fonts/fonts.js';
import type { IDesignLook } from './IDesignLook.js';

// #endregion

/**
 * The look of everything for which nobody chose anything.
 *
 * @public
 */
export const defaultDesignLook: IDesignLook = Object.freeze({
    design: defaultDesign.id,
    mainColor: null,
    secondColor: null,
    headingFont: defaultFont.id,
    textFont: defaultFont.id,
    corners: 'soft',
    spacing: 'normal',
    appearance: 'light',
    ground: 'neutral',
    headingColor: 'dark',
});
