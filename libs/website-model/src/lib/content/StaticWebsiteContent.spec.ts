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
    colors: [],
    extras: [],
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

    it('ignores names that every object has', async () => {
        expect(await content.image('eigenes')).toEqual(image);
        expect(await content.image('constructor')).toBeUndefined();
    });

    it('suggests a pellet stove to someone who wants one', async () => {
        expect((await content.recommendProducts([1, 1], 1)).map((entry) => entry.id)).toEqual(['Kubo']);
        expect((await content.recommendProducts([1, 0], 2)).map((entry) => entry.id)).not.toContain('Kubo');
    });
});
