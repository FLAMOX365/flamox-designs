// #region Imports

import type { IProductSearch, IProductSearchResult } from './IProductSearch.js';
import type { IPosition, IPostcodeDirectory } from './IPostcodeDirectory.js';
import type { IWebsiteContent } from './IWebsiteContent.js';
import type { IWebsiteData } from './IWebsiteData.js';
import { distanceBetween, postcodePosition } from './postcodeRegions.js';
import { ProductCatalog } from './ProductCatalog.js';
import type { IAward, ICategory, ICompany, IImage, INearestSite, IPerson, IPost, IProduct, IProject, IReviews, IService, ISite } from './records.js';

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
    private readonly _postcodes: IPostcodeDirectory | undefined;

    // #endregion

    // #region Ctor

    /**
     * @param data - The records of the organization.
     * @param postcodes - Exact positions of postcodes. Without them the nearest site is an estimate for German postcodes.
     */
    constructor(data: IWebsiteData, postcodes?: IPostcodeDirectory) {
        this._data = data;
        this._catalog = new ProductCatalog(data.products, data.categories, data.sites);
        this._postcodes = postcodes;
    }

    // #endregion

    // #region Properties

    public get postcodeSource(): IPostcodeDirectory['source'] | undefined {
        return this._postcodes?.source;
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

    /** @remarks Measures as the crow flies. Sites without a position count with that of their postcode. */
    public async nearestSite(postcode: string): Promise<INearestSite | undefined> {
        const from = this.locate(postcode);
        const [nearest] = this._data.sites
            .flatMap((site) => {
                const { latitude, longitude } = site;
                const own = /\b\d{4,5}\b/u.exec(site.postcode)?.[0] ?? '';
                const to = latitude === undefined || longitude === undefined ? this.locate(own) : [{ latitude, longitude }];
                const distance = Math.min(...from.flatMap((start) => to.map((end) => distanceBetween(start, end))));
                return Number.isFinite(distance) ? [{ site, distance, digits: Math.abs(Number(postcode) - Number(own)) }] : [];
            })
            // At the same distance closer numbers count as closer places.
            .sort((left, right) => left.distance - right.distance || left.digits - right.digits);
        return nearest && { ...nearest.site, ...(this._postcodes && { distance: Math.round(nearest.distance) }) };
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

    private locate(postcode: string): readonly IPosition[] {
        if (this._postcodes) return this._postcodes.find(postcode);
        const region = /^\d{5}$/u.test(postcode) ? postcodePosition(postcode) : undefined;
        return region ? [region] : [];
    }

    // #endregion
}
