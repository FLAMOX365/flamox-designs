import type { IPage, IWebsite } from './IWebsite.js';

/**
 * Tells whether search engines may show a page.
 *
 * @public
 */
export function isInSearch(website: IWebsite, page: IPage): boolean {
    return website.search?.enabled !== false && page.inSearch !== false;
}
