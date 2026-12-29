// #region Imports

import type { IProductSearch, IProductSearchResult } from './IProductSearch.js';
import type { IWebsiteContent } from './IWebsiteContent.js';
import type { IWebsiteData } from './IWebsiteData.js';
import { postcodeDistance } from './postcodeRegions.js';
import { ProductCatalog } from './ProductCatalog.js';
import type { IAward, ICategory, ICompany, IImage, IPerson, IPost, IProduct, IProject, IReviews, IService, ISite, ISiteMap } from './records.js';

// #endregion

/**
 * Serves content from plain data, for example from a published snapshot or for tests.
 *
 * @public
 */
export class StaticWebsiteContent implements IWebsiteContent {
    // #region Fields

    private readonly _data: IWebsiteData;
    private readonly _catalog: ProductCatalog;

    // #endregion

    // #region Ctor

    constructor(data: IWebsiteData) {
        this._data = data;
        this._catalog = new ProductCatalog(data.products, data.categories, data.sites);
    }

    // #endregion

    // #region Methods

    public async company(): Promise<ICompany> {
        return this._data.company;
    }

    public async image(id: string): Promise<IImage | undefined> {
        return Object.hasOwn(this._data.images, id) ? this._data.images[id] : undefined;
    }

    public async products(ids: readonly string[]): Promise<readonly IProduct[]> {
        return ids.flatMap((id) => this._data.products.find((product) => product.id === id) ?? []);
    }

    public async newestProducts(count: number): Promise<readonly IProduct[]> {
        return this._catalog.search({ text: '', filters: {}, sort: 'new' }).products.slice(0, count);
    }

    public async searchProducts(search: IProductSearch): Promise<IProductSearchResult> {
        return this._catalog.search(search);
    }

    public async similarProducts(id: string, count: number): Promise<readonly IProduct[]> {
        return this._catalog.similar(id, count);
    }

    public async recommendProducts(answers: readonly number[], count: number): Promise<readonly IProduct[]> {
        return this._catalog.recommend(answers, count);
    }

    public async exhibitedProducts(siteIds: readonly string[]): Promise<readonly IProduct[]> {
        return this._data.products.filter((product) => product.siteIds.some((id) => siteIds.includes(id)));
    }

    public async categories(): Promise<readonly ICategory[]> {
        return this._data.categories;
    }

    public async manufacturers(): Promise<readonly { readonly id: string; readonly name: string }[]> {
        return this._data.manufacturers;
    }

    public async services(): Promise<readonly IService[]> {
        return this._data.services;
    }

    public async sites(): Promise<readonly ISite[]> {
        return this._data.sites;
    }

    /** @remarks Estimates the distance as the crow flies from the German postcode regions. */
    public async nearestSite(postcode: string): Promise<ISite | undefined> {
        if (!/^\d{5}$/u.test(postcode)) return undefined;
        return this._data.sites
            .flatMap((site) => {
                const distance = postcodeDistance(postcode, /\b\d{5}\b/u.exec(site.postcode)?.[0] ?? '');
                return distance === undefined ? [] : [{ site, distance }];
            })
            .sort((left, right) => left.distance - right.distance)[0]?.site;
    }

    public async siteMap(): Promise<ISiteMap | undefined> {
        return this._data.map;
    }

    public async people(): Promise<readonly IPerson[]> {
        return this._data.people;
    }

    public async projects(): Promise<readonly IProject[]> {
        return this._data.projects;
    }

    public async posts(): Promise<readonly IPost[]> {
        return this._data.posts;
    }

    public async reviews(): Promise<IReviews> {
        return this._data.reviews;
    }

    public async awards(): Promise<readonly IAward[]> {
        return this._data.awards;
    }

    // #endregion
}
