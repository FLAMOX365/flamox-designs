// #region Imports

import { blockDefinition } from '../blocks/blockDefinitions.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IPage, IWebsite } from './IWebsite.js';
import { pageDefinitions } from './pageDefinitions.js';

// #endregion

/**
 * Tells whether a page has nothing to show, for example the projects of an organization without any project.
 *
 * @remarks Home page, legal pages and the pages of single records never count as blank.
 *
 * @param page - The page to check.
 * @param website - The website that contains the page.
 * @param references - The records the organization offers.
 *
 * @public
 */
export function isBlankPage(page: IPage, website: IWebsite, references: IWebsiteReferences): boolean {
    const { lists, record } = pageDefinitions.find(({ id }) => id === page.id) ?? {};
    if (page.kind === 'home' || page.kind === 'legal' || record) return false;
    if (lists && references[lists]?.length === 0) return true;
    return page.blocks.every((block) => !block.enabled || blockDefinition(block.type).emptyReason(block.properties, website, references) !== undefined);
}
