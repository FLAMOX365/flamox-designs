import type { IProduct } from './records.js';

/**
 * A filter of the product list.
 *
 * @public
 */
export type ProductFilter =
    'category' | 'manufacturer' | 'series' | 'power' | 'width' | 'height' | 'depth' | 'price' | 'flue' | 'glass' | 'energy' | 'feature' | 'site';

/**
 * The order of the product list.
 *
 * @public
 */
export type ProductSort = 'new' | 'name' | 'power' | 'price';

/**
 * What a visitor searches for.
 *
 * @public
 */
export interface IProductSearch {
    readonly text: string;
    readonly filters: Readonly<Partial<Record<ProductFilter, readonly string[]>>>;
    /** Chosen values of the configurations by the names from `selectionValues`, for example the color. */
    readonly choices?: Readonly<Record<string, readonly string[]>>;
    readonly sort: ProductSort;
    /** How many of the found products to leave out, for example those of earlier pages. */
    readonly skip?: number;
    /** The most products to return. Without it all found products are returned. */
    readonly take?: number;
}

/**
 * A value visitors can filter by, with the number of products it would show.
 *
 * @public
 */
export interface IFilterOption {
    readonly value: string;
    readonly label: string;
    /** The limits of a value that stands for numbers, so it can be written in any language. */
    readonly range?: IFilterRange;
    readonly count: number;
}

/**
 * Numbers above `from` and up to `to`. A missing limit leaves the range open.
 *
 * @public
 */
export interface IFilterRange {
    readonly from?: number;
    readonly to?: number;
    readonly unit: string;
}

/**
 * The products that match a search and the values visitors can filter by.
 *
 * @public
 */
export interface IProductSearchResult {
    /** The found products, limited by `skip` and `take`. */
    readonly products: readonly IProduct[];
    /** The number of all found products. */
    readonly total: number;
    readonly options: Readonly<Record<ProductFilter, readonly IFilterOption[]>>;
    /**
     * What the configurations of the found products offer, in the order of the catalog. Without a search or a filter there are
     * none. Otherwise there are only a few that many of the found products share, and always those the visitor chose.
     */
    readonly choices: readonly { readonly name: string; readonly label: string; readonly options: readonly IFilterOption[] }[];
}
