import type { IAward, ICategory, ICompany, IImage, IPerson, IPost, IProduct, IProject, IReviews, IService, ISite, ISiteMap } from './records.js';

/**
 * The complete content of an organization as plain data.
 *
 * @public
 */
export interface IWebsiteData {
    readonly company: ICompany;
    readonly images: Readonly<Record<string, IImage>>;
    /** Products, newest first. */
    readonly products: readonly IProduct[];
    readonly categories: readonly ICategory[];
    readonly manufacturers: readonly { readonly id: string; readonly name: string }[];
    readonly services: readonly IService[];
    readonly sites: readonly ISite[];
    readonly people: readonly IPerson[];
    readonly projects: readonly IProject[];
    readonly posts: readonly IPost[];
    readonly reviews: IReviews;
    readonly awards: readonly IAward[];
    readonly map?: ISiteMap;
}
