// #region Imports

import { describe, expect, it } from 'vitest';
import type { IWebsiteData } from './IWebsiteData.js';
import type { ProductSort } from './IProductSearch.js';
import type { IProduct } from './records.js';
import { StaticWebsiteContent } from './StaticWebsiteContent.js';

// #endregion

const image = { src: '/ofen.svg', alt: 'Ofen' };
const product = (id: string, values: Partial<IProduct>): IProduct => ({
    id,
    name: id,
    manufacturer: 'Nordglut',
    categoryId: 'kaminofen',
    categoryName: 'Kaminofen',
    description: '',
    image,
    powerKw: 6,
    width: 50,
    height: 100,
    depth: 40,
    flue: '',
    efficiency: 80,
    energyLabel: 'A',
    glass: 'Eine Seite',
    features: [],
    price: 1000,
    isNew: false,
    advice: '',
    questions: [],
    similarIds: [],
    configuration: null,
    documents: [],
    siteIds: [],
    ...values,
});
const site = (id: string, postcode: string) => ({ id, name: id, street: '', postcode, phone: '', image, openingHours: [], openingHoursShort: '', area: [] });
const content = new StaticWebsiteContent({
    products: [
        product('Alva', { powerKw: 5, price: 3000, siteIds: ['nord'] }),
        product('Öko', { powerKw: 9, price: null, manufacturer: 'Lohmark', isNew: true }),
        product('Kubo', { powerKw: 7, price: 2000, categoryId: 'pelletofen', categoryName: 'Pelletofen' }),
    ],
    categories: [{ id: 'kaminofen', name: 'Kaminöfen', description: '', image }],
    sites: [site('nord', '20000'), site('sued', '80000')],
    images: { eigenes: image },
} as unknown as IWebsiteData);
const search = async (values: object) => (await content.searchProducts({ text: '', filters: {}, sort: 'name', ...values })).products.map((entry) => entry.id);

describe('StaticWebsiteContent', () => {
    it('searches without regard to upper and lower case', async () => {
        expect(await search({ text: ' ÖKO ' })).toEqual(['Öko']);
        expect(await search({ text: 'pellet' })).toEqual(['Kubo']);
    });

    it('combines the values of one filter with "or" and several filters with "and"', async () => {
        expect(await search({ filters: { manufacturer: ['Nordglut', 'Lohmark'] } })).toEqual(['Alva', 'Kubo', 'Öko']);
        expect(await search({ filters: { manufacturer: ['Nordglut'], power: ['Bis 5 kW'] } })).toEqual(['Alva']);
    });

    it.each<[ProductSort, string[]]>([
        ['price', ['Kubo', 'Alva', 'Öko']],
        ['power', ['Alva', 'Kubo', 'Öko']],
        ['new', ['Öko', 'Alva', 'Kubo']],
    ])('sorts by %s', async (sort, expected) => {
        expect(await search({ sort })).toEqual(expected);
    });

    it('names categories in the filter', async () => {
        const { options } = await content.searchProducts({ text: '', filters: {}, sort: 'new' });
        expect(options.category).toContainEqual({ value: 'kaminofen', label: 'Kaminöfen' });
    });

    it('finds the nearest site only for a complete postcode', async () => {
        expect((await content.nearestSite('75000'))?.id).toBe('sued');
        expect(await content.nearestSite('750')).toBeUndefined();
    });

    it('measures the way to a site and does not compare postcodes as numbers', async () => {
        const sites = new StaticWebsiteContent({
            ...({ products: [], categories: [], images: {} } as unknown as IWebsiteData),
            sites: [site('hof', '95028'), site('gera', '07545')],
        });
        expect((await sites.nearestSite('08523'))?.id).toBe('gera');
        expect((await sites.nearestSite('99999'))?.id).toBe('gera');
        expect(await sites.nearestSite('00001')).toBeUndefined();
    });

    it('finds products without technical values and never sorts them to the front', async () => {
        const unknown = new StaticWebsiteContent({
            ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
            products: [
                product('Unbekannt', { powerKw: null, width: null, glass: null, flue: null }),
                product('Alva', { powerKw: 5, similarIds: ['Unbekannt'] }),
            ],
        });
        const { products, options } = await unknown.searchProducts({ text: '', filters: {}, sort: 'power' });
        expect(products.map(({ id }) => id)).toEqual(['Alva', 'Unbekannt']);
        expect(options.power).toEqual([{ value: 'Bis 5 kW', label: 'Bis 5 kW' }]);
        expect((await unknown.recommendProducts([1, 0], 1)).map(({ id }) => id)).toEqual(['Alva']);
    });

    it('finds all products of a series and offers only series that exist', async () => {
        const catalog = new StaticWebsiteContent({
            ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
            products: [product('Alva 5', { series: 'Alva' }), product('Alva 7', { series: 'Alva' }), product('Kubo', { series: null })],
        });
        const { products, options } = await catalog.searchProducts({ text: '', filters: { series: ['Alva'] }, sort: 'name' });
        expect(products.map(({ id }) => id)).toEqual(['Alva 5', 'Alva 7']);
        expect(options.series).toEqual([{ value: 'Alva', label: 'Alva' }]);
    });

    it('ignores names that every object has', async () => {
        expect(await content.image('eigenes')).toEqual(image);
        expect(await content.image('constructor')).toBeUndefined();
    });

    it('suggests a pellet stove to someone who wants one', async () => {
        expect((await content.recommendProducts([1, 1], 1)).map((entry) => entry.id)).toEqual(['Kubo']);
        expect((await content.recommendProducts([1, 0], 2)).map((entry) => entry.id)).not.toContain('Kubo');
    });
});
