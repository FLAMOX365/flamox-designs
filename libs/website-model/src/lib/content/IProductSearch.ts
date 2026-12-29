import type { IProduct } from './records.js';

/**
 * A filter of the product list.
 *
 * @public
 */
export type ProductFilter = 'category' | 'manufacturer' | 'series' | 'power' | 'width' | 'height' | 'depth' | 'price' | 'flue' | 'glass' | 'feature' | 'site';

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
    readonly sort: ProductSort;
}

/**
 * The products that match a search and the values visitors can filter by.
 *
 * @public
 */
export interface IProductSearchResult {
    readonly products: readonly IProduct[];
    readonly total: number;
    readonly options: Readonly<Record<ProductFilter, readonly { readonly value: string; readonly label: string }[]>>;
}
