// #region Imports

import type { IProductSearch, IProductSearchResult, ProductFilter, ProductSort } from './IProductSearch.js';
import type { ICategory, IProduct, ISite } from './records.js';

// #endregion

const roomPower = [5, 7, 9] as const;
const usualPower = 7;
/** Suggests products without a known power only after all others. */
const unknownPower = 30;
/** The upper limits of filters for numbers. The last range has none. */
const ranges = {
    power: { limits: [5, 7, 10], unit: 'kW' },
    width: { limits: [45, 60, 90], unit: 'cm' },
    height: { limits: [100, 130, 160], unit: 'cm' },
    depth: { limits: [40, 50, 60], unit: 'cm' },
    price: { limits: [2000, 4000, 7000], unit: '€' },
} as const;
const numbers = new Intl.NumberFormat('de-DE');

/**
 * Searches, filters and suggests products in memory.
 *
 * @internal
 */
export class ProductCatalog {
    // #region Fields

    private readonly _products: readonly IProduct[];
    private readonly _categories: readonly ICategory[];
    private readonly _sites: readonly ISite[];

    // #endregion

    // #region Ctor

    constructor(products: readonly IProduct[], categories: readonly ICategory[], sites: readonly ISite[]) {
        this._products = products;
        this._categories = categories;
        this._sites = sites;
    }

    // #endregion

    // #region Methods

    public search(search: IProductSearch): IProductSearchResult {
        const text = search.text.trim().toLocaleLowerCase('de');
        const filters = Object.entries(search.filters) as [ProductFilter, readonly string[]][];
        const products = this._products
            .filter((product) => !text || searchText(product).includes(text))
            .filter((product) => filters.every(([filter, values]) => !values.length || this.values(product, filter).some((value) => values.includes(value))))
            .sort(this.comparison(search.sort));
        return { products, total: products.length, options: this.options() };
    }

    public similar(id: string, count: number): IProduct[] {
        const product = this._products.find((candidate) => candidate.id === id);
        if (!product) return [];
        const chosen = product.similarIds.flatMap((similar) => this._products.find((candidate) => candidate.id === similar) ?? []);
        if (chosen.length) return chosen.slice(0, count);
        const power = product.powerKw ?? usualPower;
        const distance = (candidate: IProduct) =>
            (candidate.categoryId === product.categoryId ? 0 : 1000) + Math.abs((candidate.powerKw ?? usualPower) - power);
        return this._products
            .filter((candidate) => candidate !== product)
            .sort((left, right) => distance(left) - distance(right))
            .slice(0, count);
    }

    public recommend(answers: readonly number[], count: number): IProduct[] {
        return [...this._products].sort((left, right) => this.score(right, answers) - this.score(left, answers)).slice(0, count);
    }

    private options(): IProductSearchResult['options'] {
        const plain = (filter: ProductFilter) =>
            [...new Set(this._products.flatMap((product) => this.values(product, filter)))]
                .sort((left, right) => left.localeCompare(right, 'de'))
                .map((value) => ({ value, label: value }));
        const named = (filter: ProductFilter, records: readonly { id: string; name: string }[]) =>
            plain(filter).map(({ value }) => ({ value, label: records.find((record) => record.id === value)?.name ?? value }));
        return {
            category: named('category', this._categories),
            manufacturer: plain('manufacturer'),
            series: plain('series'),
            power: rangeOptions('power').filter(({ value }) => this.isUsed('power', value)),
            width: rangeOptions('width').filter(({ value }) => this.isUsed('width', value)),
            height: rangeOptions('height').filter(({ value }) => this.isUsed('height', value)),
            depth: rangeOptions('depth').filter(({ value }) => this.isUsed('depth', value)),
            price: rangeOptions('price').filter(({ value }) => this.isUsed('price', value)),
            flue: plain('flue'),
            glass: plain('glass'),
            feature: plain('feature'),
            site: named('site', this._sites),
        };
    }

    private isUsed(filter: ProductFilter, value: string): boolean {
        return this._products.some((product) => this.values(product, filter).includes(value));
    }

    private values(product: IProduct, filter: ProductFilter): readonly string[] {
        switch (filter) {
            case 'category':
                return [product.categoryId];
            case 'manufacturer':
                return [product.manufacturer];
            case 'series':
                return product.series ? [product.series] : [];
            case 'power':
                return rangeOf('power', product.powerKw);
            case 'width':
                return rangeOf('width', product.width);
            case 'height':
                return rangeOf('height', product.height);
            case 'depth':
                return rangeOf('depth', product.depth);
            case 'price':
                return rangeOf('price', product.price);
            case 'flue':
                return product.flue ? [product.flue] : [];
            case 'glass':
                return product.glass ? [product.glass] : [];
            case 'feature':
                return product.features;
            case 'site':
                return product.siteIds;
        }
    }

    private comparison(sort: ProductSort): (left: IProduct, right: IProduct) => number {
        switch (sort) {
            case 'name':
                return (left, right) => left.name.localeCompare(right.name, 'de');
            case 'power':
                return (left, right) => (left.powerKw ?? Number.MAX_SAFE_INTEGER) - (right.powerKw ?? Number.MAX_SAFE_INTEGER);
            case 'price':
                return (left, right) => (left.price ?? Number.MAX_SAFE_INTEGER) - (right.price ?? Number.MAX_SAFE_INTEGER);
            case 'new':
                return (left, right) => Number(right.isNew) - Number(left.isNew);
        }
    }

    private score(product: IProduct, [room = 1, fuel = 2, wish = -1, building = 2]: readonly number[]): number {
        const pellets = product.categoryName === 'Pelletofen';
        const power = product.powerKw ?? unknownPower;
        const matches = [
            fuel === 1 && pellets ? 20 : 0,
            fuel === 0 && pellets ? -20 : 0,
            wish === 0 && product.glass && product.glass !== 'Eine Seite' ? 6 : 0,
            wish === 1 && product.features.includes('Wärmespeicher') ? 6 : 0,
            wish === 2 && product.width !== null && product.width < 50 ? 6 : 0,
            building === 0 && product.features.includes('Raumluftunabhängig') ? 4 : 0,
        ];
        return matches.reduce((sum, value) => sum + value, -2 * Math.abs(power - (roomPower[room] ?? usualPower)));
    }

    // #endregion
}

function searchText({ name, manufacturer, series, categoryName, documents }: IProduct): string {
    return [name, manufacturer, series ?? '', categoryName, ...documents.map((document) => document.name)].join(' ').toLocaleLowerCase('de');
}

function rangeOptions(filter: keyof typeof ranges): { value: string; label: string }[] {
    const { limits, unit } = ranges[filter];
    const last = numbers.format(limits[limits.length - 1] ?? 0);
    return [
        ...limits.map((limit, index) => {
            const from = limits[index - 1];
            const upper = `${numbers.format(limit)} ${unit}`;
            return from === undefined ? `Bis ${upper}` : `Über ${numbers.format(from)} bis ${upper}`;
        }),
        `Über ${last} ${unit}`,
    ].map((label) => ({ value: label, label }));
}

function rangeOf(filter: keyof typeof ranges, value: number | null): string[] {
    if (value === null) return [];
    const { limits } = ranges[filter];
    const index = limits.findIndex((limit) => value <= limit);
    return rangeOptions(filter)
        .slice(index)
        .slice(0, 1)
        .map((option) => option.value);
}
