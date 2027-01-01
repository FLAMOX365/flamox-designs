// #region Imports

import { createDesignColors } from '@flamox365/design-model';
import { iconLetters } from './iconLetters.js';
import type { IWebsiteSettings } from './IWebsiteSettings.js';

// #endregion

/**
 * How the sign of a website is drawn.
 *
 * @public
 */
export interface IWebsiteIconOptions {
    /** The edge length in pixels. */
    readonly size?: number;
    /** Phones round the corners of a sign on their own, so it has to fill the whole square there. */
    readonly isRounded?: boolean;
    /** The name of the website. The sign shows its first letter. Without a name the tile stays empty. */
    readonly name?: string;
}

/**
 * Draws the sign of a website: the first letter of its name on a tile in the main color.
 *
 * @param settings - The settings of the website.
 * @returns The drawing as SVG, for example to create a PNG file from it. It needs no font.
 *
 * @public
 */
export function drawWebsiteIcon(settings: IWebsiteSettings, { size = 32, isRounded = true, name = '' }: IWebsiteIconOptions = {}): string {
    const { main, onMain } = createDesignColors(settings, 'light');
    const letter = findLetter(name);
    const sign = letter && `<path transform="translate(16 8) scale(0.16)" fill="${onMain}" d="${letter}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" rx="${isRounded ? 7 : 0}" fill="${main}"/>${sign}</svg>`;
}

/** An accent that has no drawing of its own is left out. */
function findLetter(name: string): string {
    const [first = ''] = /[\p{L}\p{N}]/u.exec(name) ?? [];
    const capital = first.toLocaleUpperCase('de').normalize('NFC');
    return iconLetters[capital] ?? iconLetters[capital.normalize('NFD').charAt(0)] ?? '';
}
