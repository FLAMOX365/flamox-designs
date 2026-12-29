// #region Imports

import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IWebsiteData } from './IWebsiteData.js';

// #endregion

/**
 * Lists the records of an organization the way the designer and new websites need them.
 *
 * @public
 */
export function websiteReferences(data: Omit<IWebsiteData, 'company' | 'images' | 'reviews' | 'awards'>): IWebsiteReferences {
    const options = (records: readonly { readonly id: string; readonly name: string }[]) => records.map(({ id, name }) => ({ value: id, label: name }));
    const products = (records: IWebsiteData['products']) => records.map(({ id, name, manufacturer }) => ({ value: id, label: `${name}, ${manufacturer}` }));
    return {
        products: products(data.products),
        exhibits: products(data.products.filter(({ siteIds }) => siteIds.length > 0)),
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
