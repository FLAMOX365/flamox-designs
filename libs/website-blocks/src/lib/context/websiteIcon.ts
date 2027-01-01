// #region Imports

import { drawWebsiteIcon, type IWebsiteSettings } from '@flamox365/website-model';

// #endregion

/**
 * The sign of the website for the tab of the browser.
 *
 * @returns An address that contains the drawing, so the browser asks for no further file.
 */
export function websiteIcon(settings: IWebsiteSettings): string {
    return `data:image/svg+xml,${encodeURIComponent(drawWebsiteIcon(settings))}`;
}
