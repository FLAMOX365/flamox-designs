// #region Imports

import { createDesignColors } from '@flamox365/design-model';
import type { IWebsiteSettings } from '@flamox365/website-model';
import { reiconFlame } from '@pixel-brewery/mosaik-icons/reicon';

// #endregion

/**
 * Draws the sign of the website for the tab of the browser: the flame of the logo on a tile in the main color.
 *
 * @returns An address that contains the drawing, so the browser asks for no further file.
 */
export function websiteIcon(settings: IWebsiteSettings): string {
    const { main, onMain } = createDesignColors(settings, 'light');
    const flame = reiconFlame.body.replaceAll('currentColor', onMain);
    const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${main}"/><g transform="translate(4 4)">${flame}</g></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(drawing)}`;
}
