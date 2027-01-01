// #region Imports

import { blockDefinitions } from '../blocks/blockDefinitions.js';
import { pageDefinitions } from '../website/pageDefinitions.js';
import { suggestNavigation } from '../routes/suggestNavigation.js';
import type { StarterTexts } from './StarterTexts.js';
import { websiteTemplates } from './websiteTemplates.js';

// #endregion

/**
 * Lists every text that templates, new pages and new blocks start with, so that an application can translate them. Addresses of pages begin with a slash.
 *
 * @public
 */
export function listStarterTexts(): readonly string[] {
    const found = new Set<string>();
    // Every lookup of a translation names a text that needs one.
    const texts = new Proxy<StarterTexts>({}, { get: (_, text) => void (typeof text === 'string' && text && text !== '/' && found.add(text)) });
    for (const template of websiteTemplates) suggestNavigation(template.create({ texts }).pages, texts);
    for (const definition of Object.values(blockDefinitions)) definition.createProperties({}, texts);
    // Websites of older templates start with these descriptions. Their translations tell them from own words.
    for (const { description } of pageDefinitions) found.add(description);
    return [...found];
}
