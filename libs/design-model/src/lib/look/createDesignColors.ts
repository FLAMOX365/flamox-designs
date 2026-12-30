// #region Imports

import { Color } from '../colors/Color.js';
import type { IDesignLook } from './IDesignLook.js';
import type { IGroundColors } from './IGroundColors.js';
import { findDesignOption } from './findDesignOption.js';
import { groundOptions } from './groundOptions.js';

// #endregion

/** How clearly a colored surface stands out from its ground, so that a button never disappears. A dark ground needs more. */
const surfaceContrast = { light: 1.4, dark: 2 } as const;

/**
 * The complete colors of a look for light or dark, each in the form `#rrggbb`. Every pair of text and surface is readable, and every colored surface stands out from its ground.
 *
 * @public
 */
export interface IDesignColors extends IGroundColors {
    /** Surfaces in the main color. */
    readonly main: string;
    /** Text on surfaces in the main color. */
    readonly onMain: string;
    /** Text in the main color on the ground. */
    readonly mainText: string;
    /** Surfaces in the second color. */
    readonly second: string;
    /** Text on surfaces in the second color. */
    readonly onSecond: string;
    /** Text in the second color on the ground. */
    readonly secondText: string;
    /** Headings. */
    readonly title: string;
}

/**
 * Calculates the colors of a look. Every medium uses them, so the same choices give the same colors.
 *
 * @public
 * @param look - The chosen look.
 * @param scheme - Light or dark.
 * @param organizationColor - The color of the organization; it applies while the look has no own main color.
 * @returns The colors.
 * @throws A RangeError for a chosen color or ground that is not valid, so nothing unchecked reaches a style sheet.
 */
export function createDesignColors(
    look: Pick<IDesignLook, 'mainColor' | 'secondColor' | 'ground' | 'headingColor'>,
    scheme: 'light' | 'dark',
    organizationColor?: string | null,
): IDesignColors {
    const ground = findDesignOption(groundOptions, look.ground)[scheme];
    const contrast = Color.parse(ground.contrast);
    const main = look.mainColor === null ? (Color.read(organizationColor) ?? Color.parse(standardMainColor)) : Color.parse(look.mainColor);
    const second = look.secondColor === null ? main : Color.parse(look.secondColor);
    const mainSurface = main.readableOn(contrast, surfaceContrast[scheme]).asSurface();
    const secondSurface = second.readableOn(contrast, surfaceContrast[scheme]).asSurface();
    const mainText = main.readableOn(contrast).toString();
    return {
        ...ground,
        main: mainSurface.toString(),
        onMain: mainSurface.textColor().toString(),
        mainText,
        second: secondSurface.toString(),
        onSecond: secondSurface.textColor().toString(),
        secondText: second.readableOn(contrast).toString(),
        title: look.headingColor === 'main' ? mainText : ground.strong,
    };
}

/**
 * The main color while neither the look nor the organization has one.
 *
 * @public
 */
export const standardMainColor = '#17324d';
