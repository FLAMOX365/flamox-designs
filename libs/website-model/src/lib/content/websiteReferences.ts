// #region Imports

import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IWebsiteData } from './IWebsiteData.js';

// #endregion

/**
 * Lists the records of an organization the way the designer and new websites need them.
 *
 * @public
 */
export function websiteReferences(data: Omit<IWebsiteData, 'company' | 'images' | 'reviews' | 'awards' | 'map'>): IWebsiteReferences {
    const options = (records: readonly { readonly id: string; readonly name: string }[]) => records.map(({ id, name }) => ({ value: id, label: name }));
    return {
        products: data.products.map(({ id, name, manufacturer }) => ({ value: id, label: `${name}, ${manufacturer}` })),
        categories: options(data.categories),
        manufacturers: options(data.manufacturers),
        series: [...new Set(data.products.flatMap(({ series }) => series || []))]
            .sort((left, right) => left.localeCompare(right, 'de'))
            .map((name) => ({ value: name, label: name })),
        services: options(data.services),
        projects: options(data.projects),
        sites: options(data.sites),
        people: options(data.people),
        posts: options(data.posts),
    };
}
