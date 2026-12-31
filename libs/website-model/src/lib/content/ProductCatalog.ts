// #region Imports

import type { IFilterOption, IProductSearch, IProductSearchResult, ProductFilter, ProductSort } from './IProductSearch.js';
import { nameOf } from './ProductConfigurator.js';
import type { ICategory, IProduct, ISite, ITechnicalValues } from './records.js';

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
const filters: readonly ProductFilter[] = [
    'category',
    'manufacturer',
    'series',
    'power',
    'width',
    'height',
    'depth',
    'price',
    'flue',
    'glass',
    'energy',
    'feature',
    'site',
];
const numbers = new Intl.NumberFormat('de-DE');
/** Large catalogs offer hundreds of choices, most of them for a few products. A list shows only the most useful ones. */
const maximumChoices = 8;
/** The part of the found products that has to offer a choice. */
const usualChoice = 0.1;
/** A choice with more values is too long to help. It appears as soon as fewer products are left. */
const maximumChoiceValues = 12;

/** What visitors can choose for the products, for example the color. */
interface IChoiceGroup {
    readonly name: string;
    readonly label: string;
    readonly values: readonly { readonly value: string; readonly label: string }[];
}

/** How many products have a filter or choice at all, and how many have each of its values. */
interface ICount {
    products: number;
    readonly values: Map<string, number>;
}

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
    /** The values of every product by the name of the filter or choice, collected at the first search. */
    private _values: ReadonlyMap<IProduct, Readonly<Record<string, readonly string[]>>> | undefined;
    private _groups: readonly IChoiceGroup[] | undefined;
    private _sharedNames: ReadonlyMap<string, string> | undefined;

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
        const found = text ? this._products.filter((product) => searchText(product).includes(text)) : this._products;
        const restrictions = Object.entries({ ...search.filters, ...search.choices }).filter(([, values]) => values.length > 0);
        const matching = (except?: string) =>
            found.filter((product) =>
                restrictions.every(([name, values]) => name === except || this.valuesOf(product)[name]?.some((value) => values.includes(value))),
            );
        const products = matching();
        const shared = this.count(products);
        /* A filter keeps offering its other values, so its own restriction does not count for them. */
        const own = new Map(restrictions.map(([name]) => [name, this.count(matching(name))]));
        const { skip = 0, take = products.length } = search;
        const counted = (name: string) => (own.get(name) ?? shared).get(name);
        const count = (name: string, value: string) => counted(name)?.values.get(value) ?? 0;
        return {
            products: products.sort(this.comparison(search.sort)).slice(skip, skip + take),
            total: products.length,
            options: this.options(count),
            choices: this.choices(search, products.length, counted),
        };
    }

    /** Shows only what the content suggests; no suggestion is better than a wrong one. */
    public similar(id: string, count: number): IProduct[] {
        const product = this._products.find((candidate) => candidate.id === id);
        return (product?.similarIds ?? []).flatMap((similar) => this._products.find((candidate) => candidate.id === similar) ?? []).slice(0, count);
    }

    public recommend(answers: readonly number[], count: number): IProduct[] {
        return [...this._products].sort((left, right) => this.score(right, answers) - this.score(left, answers)).slice(0, count);
    }

    private options(count: (name: string, value: string) => number): IProductSearchResult['options'] {
        const known = (filter: ProductFilter) => [...new Set(this._products.flatMap((product) => this.valuesOf(product)[filter] ?? []))];
        const counted = (filter: ProductFilter, entries: readonly Omit<IFilterOption, 'count'>[]): IFilterOption[] =>
            entries.map((entry) => ({ ...entry, count: count(filter, entry.value) }));
        const plain = (filter: ProductFilter) =>
            counted(
                filter,
                known(filter)
                    .sort((left, right) => left.localeCompare(right, 'de', { numeric: true }))
                    .map((value) => ({ value, label: value })),
            );
        const named = (filter: ProductFilter, records: readonly { id: string; name: string }[]) =>
            plain(filter).map((option) => ({ ...option, label: records.find((record) => record.id === option.value)?.name ?? option.value }));
        const ranged = (filter: keyof typeof ranges) => {
            const used = known(filter);
            return counted(
                filter,
                rangeOptions(filter).filter(({ value }) => used.includes(value)),
            );
        };
        return {
            category: named('category', this._categories),
            manufacturer: plain('manufacturer'),
            series: plain('series'),
            power: ranged('power'),
            width: ranged('width'),
            height: ranged('height'),
            depth: ranged('depth'),
            price: ranged('price'),
            flue: plain('flue'),
            glass: plain('glass'),
            // More plus signs stand for a better class, so A+ comes before A.
            energy: plain('energy').sort((left, right) => left.value.charAt(0).localeCompare(right.value.charAt(0)) || right.value.length - left.value.length),
            feature: plain('feature'),
            site: named('site', this._sites),
        };
    }

    /** Offers the most common choices of the found products. What the visitor chose always stays, so it can be taken back. */
    private choices(search: IProductSearch, total: number, counted: (name: string) => Readonly<ICount> | undefined): IProductSearchResult['choices'] {
        const isNarrowed = search.text.trim() !== '' || Object.values({ ...search.filters, ...search.choices }).some((values) => values.length > 0);
        if (!isNarrowed) return [];
        const offers = this.choiceGroups().map(({ name, label, values }) => {
            const chosen = search.choices?.[name] ?? [];
            const count = counted(name);
            const options = values
                .map((option) => ({ ...option, count: count?.values.get(option.value) ?? 0 }))
                .filter((option) => option.count > 0 || chosen.includes(option.value));
            const isLong = options.length > maximumChoiceValues;
            return {
                choice: { name, label, options: isLong ? options.filter(({ value }) => chosen.includes(value)) : options },
                isChosen: chosen.length > 0,
                isUseful: !isLong && options.length > 1 && (count?.products ?? 0) >= total * usualChoice,
                products: count?.products ?? 0,
            };
        });
        const useful = offers.filter(({ isChosen, isUseful }) => !isChosen && isUseful).sort((left, right) => right.products - left.products);
        const chosen = offers.filter(({ isChosen }) => isChosen);
        const shown = new Set([...chosen, ...useful.slice(0, Math.max(0, maximumChoices - chosen.length))]);
        return offers.filter((offer) => shown.has(offer)).map(({ choice }) => choice);
    }

    /** Counts products by filter and value. A product counts once for each of its values. */
    private count(products: readonly IProduct[]): ReadonlyMap<string, Readonly<ICount>> {
        const counts = new Map<string, ICount>();
        for (const product of products) {
            for (const [name, values] of Object.entries(this.valuesOf(product))) {
                if (values.length === 0) continue;
                const count = counts.get(name) ?? { products: 0, values: new Map<string, number>() };
                counts.set(name, count);
                count.products += 1;
                for (const value of values) count.values.set(value, (count.values.get(value) ?? 0) + 1);
            }
        }
        return counts;
    }

    /**
     * Some products count a choice among the basic ones and others among the extras. Visitors find both under the basic name.
     *
     * @returns The basic names by the names of the extras.
     */
    private sharedNames(): ReadonlyMap<string, string> {
        if (this._sharedNames) return this._sharedNames;
        const labels = new Map<string, string>();
        const separate = new Set<string>();
        for (const choices of this._products.map(choicesOf)) {
            const names = new Set(choices.map(({ name }) => name));
            for (const { name, basicName, label } of choices) {
                if (!labels.has(name)) labels.set(name, label);
                if (name !== basicName && names.has(basicName)) separate.add(name);
            }
        }
        const extras = this._products.flatMap(choicesOf).filter(({ name, basicName }) => name !== basicName && !separate.has(name));
        this._sharedNames = new Map(
            extras.filter(({ name, basicName }) => labels.get(name) === labels.get(basicName)).map(({ name, basicName }) => [name, basicName]),
        );
        return this._sharedNames;
    }

    private valuesOf(product: IProduct): Readonly<Record<string, readonly string[]>> {
        this._values ??= new Map(
            this._products.map((entry) => [
                entry,
                {
                    ...Object.fromEntries(filters.map((filter) => [filter, [...new Set(this.values(entry, filter))]])),
                    ...Object.fromEntries(choicesOf(entry).map(({ name, values }) => [this.sharedNames().get(name) ?? name, values.map(({ key }) => key)])),
                },
            ]),
        );
        return this._values.get(product) ?? {};
    }

    /** Collects what the products offer to choose. The same key means the same choice, and the first product names it. */
    private choiceGroups(): readonly IChoiceGroup[] {
        if (this._groups) return this._groups;
        const groups = new Map<string, { label: string; position: number; values: Map<string, { label: string; position: number }> }>();
        for (const { name, label, position, values } of this._products.flatMap(choicesOf)) {
            const sharedName = this.sharedNames().get(name) ?? name;
            const group = groups.get(sharedName) ?? { label, position, values: new Map<string, { label: string; position: number }>() };
            groups.set(sharedName, group);
            group.position = Math.min(group.position, position);
            for (const [index, value] of values.entries()) {
                const known = group.values.get(value.key);
                group.values.set(value.key, { label: known?.label ?? value.label, position: Math.min(known?.position ?? index, index) });
            }
        }
        const inOrder = (left: { label: string; position: number }, right: { label: string; position: number }) =>
            left.position - right.position || left.label.localeCompare(right.label, 'de', { numeric: true });
        this._groups = [...groups]
            .filter(([, { values }]) => values.size > 1)
            .sort(([, left], [, right]) => inOrder(left, right))
            .map(([name, { label, values }]) => ({
                name,
                label,
                values: [...values].sort(([, left], [, right]) => inOrder(left, right)).map(([value, option]) => ({ value, label: option.label })),
            }));
        return this._groups;
    }

    private values(product: IProduct, filter: ProductFilter): readonly string[] {
        switch (filter) {
            case 'category':
                return [product.categoryId];
            case 'manufacturer':
                return [product.manufacturer, ...(product.brand ? [product.brand] : [])];
            case 'series':
                return product.series ? [product.series] : [];
            case 'power':
                return versions(product, 'powerKw').flatMap((value) => rangeOf('power', value));
            case 'width':
                return versions(product, 'width').flatMap((value) => rangeOf('width', value));
            case 'height':
                return versions(product, 'height').flatMap((value) => rangeOf('height', value));
            case 'depth':
                return versions(product, 'depth').flatMap((value) => rangeOf('depth', value));
            case 'price':
                return rangeOf('price', product.price);
            case 'flue':
                return versions(product, 'flue');
            case 'glass':
                return versions(product, 'glass');
            case 'energy':
                return product.energyLabel ? [product.energyLabel] : [];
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
        const pellets = product.heatsWithPellets === true;
        const power = product.powerKw ?? unknownPower;
        const matches = [
            fuel === 1 && pellets ? 20 : 0,
            fuel === 0 && pellets ? -20 : 0,
            wish === 0 && product.glass && product.glass !== 'Eine Seite' ? 6 : 0,
            wish === 1 && product.features.includes('Wärmespeicher') ? 6 : 0,
            wish === 2 && product.width !== null && product.width < 50 ? 6 : 0,
            building === 0 && product.usesExteriorAir ? 4 : 0,
        ];
        return matches.reduce((sum, value) => sum + value, -2 * Math.abs(power - (roomPower[room] ?? usualPower)));
    }

    // #endregion
}

/** The known values of a product and its versions. */
function versions<TKey extends keyof ITechnicalValues>(product: IProduct, key: TKey): NonNullable<ITechnicalValues[TKey]>[] {
    const values = [product[key], ...(product.configuration?.basePrices ?? []).map(({ technical }) => technical?.[key])];
    return [...new Set(values.filter((value): value is NonNullable<ITechnicalValues[TKey]> => value !== null && value !== undefined && value !== ''))];
}

/** Everything a visitor can choose for a product, with the position in the catalog. */
function choicesOf({ configuration }: IProduct) {
    return (['base', 'options'] as const).flatMap((kind, index) =>
        (configuration?.[kind] ?? []).map(({ key, label, values }, position) => ({
            name: nameOf(kind, key),
            basicName: nameOf('base', key),
            label,
            position: position + (index && (configuration?.base.length ?? 0)),
            values,
        })),
    );
}

function searchText({ name, manufacturer, brand, series, categoryName, documents }: IProduct): string {
    return [name, manufacturer, brand ?? '', series ?? '', categoryName, ...documents.flatMap((document) => [document.name, document.type ?? ''])]
        .join(' ')
        .toLocaleLowerCase('de');
}

function rangeOptions(filter: keyof typeof ranges): Omit<IFilterOption, 'count'>[] {
    const { limits, unit } = ranges[filter];
    return [...limits, undefined].map((to, index) => {
        const from = limits[index - 1];
        const upper = to === undefined ? '' : `${numbers.format(to)} ${unit}`;
        const lower = from === undefined ? '' : numbers.format(from);
        const value = !lower ? `Bis ${upper}` : upper ? `Über ${lower} bis ${upper}` : `Über ${lower} ${unit}`;
        return { value, label: value, range: { unit, ...(from !== undefined && { from }), ...(to !== undefined && { to }) } };
    });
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
