import type { IProductSearch, IProductSearchResult } from './IProductSearch.js';
import type { IPostcodeDirectory } from './IPostcodeDirectory.js';
import type { IAward, ICategory, ICompany, IImage, INearestSite, IPerson, IPost, IProduct, IProject, IReviews, IService, ISite } from './records.js';

/**
 * The content of an organization. The application that hosts the website implements it.
 *
 * @remarks Blocks ask only for what they show. An implementation returns published records of exactly one organization and nothing else. Unknown identifiers are left out instead of failing, so a deleted record never breaks a page.
 *
 * @public
 */
export interface IWebsiteContent {
    company(): Promise<ICompany>;
    image(id: string): Promise<IImage | undefined>;
    /** Returns the products in the requested order. */
    products(ids: readonly string[]): Promise<readonly IProduct[]>;
    newestProducts(count: number): Promise<readonly IProduct[]>;
    searchProducts(search: IProductSearch): Promise<IProductSearchResult>;
    similarProducts(id: string, count: number): Promise<readonly IProduct[]>;
    /** Suggests products for the answers of the product finder, given by position. */
    recommendProducts(answers: readonly number[], count: number): Promise<readonly IProduct[]>;
    exhibitedProducts(siteIds: readonly string[]): Promise<readonly IProduct[]>;
    categories(): Promise<readonly ICategory[]>;
    manufacturers(): Promise<readonly { readonly id: string; readonly name: string }[]>;
    services(): Promise<readonly IService[]>;
    sites(): Promise<readonly ISite[]>;
    nearestSite(postcode: string): Promise<INearestSite | undefined>;
    /** Where the positions of postcodes come from. Without it the search only estimates and names no distance. */
    readonly postcodeSource?: IPostcodeDirectory['source'] | undefined;
    people(): Promise<readonly IPerson[]>;
    projects(): Promise<readonly IProject[]>;
    posts(): Promise<readonly IPost[]>;
    reviews(): Promise<IReviews>;
    awards(): Promise<readonly IAward[]>;
}
