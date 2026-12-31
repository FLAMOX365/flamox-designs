// #region Imports

import { describe, expect, it } from 'vitest';
import type { IPosition } from './IPostcodeDirectory.js';
import type { IProductConfiguration } from './IProductConfiguration.js';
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
        product('Kubo', { powerKw: 7, price: 2000, categoryId: 'pelletofen', categoryName: 'Pelletofen', heatsWithPellets: true }),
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

    it('returns one part of the found products and still counts all of them', async () => {
        expect(await search({ skip: 1, take: 1 })).toEqual(['Kubo']);
        expect(await search({ skip: 5, take: 1 })).toEqual([]);
        const { total, options } = await content.searchProducts({ text: '', filters: {}, sort: 'name', take: 1 });
        expect(total).toBe(3);
        expect(options.category).toContainEqual({ value: 'kaminofen', label: 'Kaminöfen', count: 2 });
    });

    it('names categories in the filter', async () => {
        const { options } = await content.searchProducts({ text: '', filters: {}, sort: 'new' });
        expect(options.category).toContainEqual({ value: 'kaminofen', label: 'Kaminöfen', count: 2 });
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
        expect(options.power).toEqual([{ value: 'Bis 5 kW', label: 'Bis 5 kW', range: { to: 5, unit: 'kW' }, count: 1 }]);
        expect((await unknown.recommendProducts([1, 0], 1)).map(({ id }) => id)).toEqual(['Alva']);
    });

    it('suggests exactly the similar products of the content in their order', async () => {
        const catalog = new StaticWebsiteContent({
            ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
            products: [product('Alva', { similarIds: ['Öko', 'gone', 'Kubo'] }), product('Kubo', {}), product('Öko', {})],
        });
        expect((await catalog.similarProducts('Alva', 3)).map(({ id }) => id)).toEqual(['Öko', 'Kubo']);
        expect((await catalog.similarProducts('Alva', 1)).map(({ id }) => id)).toEqual(['Öko']);
        expect(await catalog.similarProducts('Kubo', 3)).toEqual([]);
    });

    it('finds all products of a series and offers only series that exist', async () => {
        const catalog = new StaticWebsiteContent({
            ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
            products: [product('Alva 5', { series: 'Alva' }), product('Alva 7', { series: 'Alva' }), product('Kubo', { series: null })],
        });
        const { products, options } = await catalog.searchProducts({ text: '', filters: { series: ['Alva'] }, sort: 'name' });
        expect(products.map(({ id }) => id)).toEqual(['Alva 5', 'Alva 7']);
        expect(options.series).toEqual([{ value: 'Alva', label: 'Alva', count: 2 }]);
    });

    describe('with configurations', () => {
        const choice = (key: string, label: string, ...values: string[]) => ({
            key,
            label,
            values: values.map((value) => ({ key: value, label: value, surcharge: 0 })),
        });
        const configuration = (values: Partial<IProductConfiguration>): IProductConfiguration => ({
            vatRatePercent: 19,
            base: [],
            options: [],
            basePrices: [],
            rules: [],
            combinations: null,
            images: [],
            ...values,
        });
        const catalog = new StaticWebsiteContent({
            ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
            products: [
                product('Alva', {
                    configuration: configuration({
                        base: [choice('farbe', 'Farbe', 'Schwarz', 'Sand')],
                        options: [choice('griff', 'Griff', 'Holz')],
                        basePrices: [
                            { matches: {}, price: 100 },
                            { matches: { farbe: 'Sand' }, price: 120, technical: { width: 80 } },
                        ],
                    }),
                }),
                product('Kubo', {
                    manufacturer: 'Lohmark',
                    brand: 'Nordgruppe',
                    configuration: configuration({ base: [choice('farbe', 'Korpus', 'Schwarz', 'Grau')] }),
                }),
                product('Öko', { documents: [{ name: 'KK-50.pdf', url: '#', size: '', type: 'Bedienungsanleitung' }] }),
            ],
        });
        const find = (values: object) => catalog.searchProducts({ text: '', filters: {}, sort: 'name', ...values });
        const ids = async (values: object) => (await find(values)).products.map(({ id }) => id);

        it('offers what the products let visitors choose, but no choice with a single value', async () => {
            const { choices } = await find({ filters: { category: ['kaminofen'] } });
            expect(choices).toEqual([
                {
                    name: 'b-farbe',
                    label: 'Farbe',
                    options: [
                        { value: 'Schwarz', label: 'Schwarz', count: 2 },
                        { value: 'Grau', label: 'Grau', count: 1 },
                        { value: 'Sand', label: 'Sand', count: 1 },
                    ],
                },
            ]);
        });

        it('filters by a choice and counts its other values as if it were not set', async () => {
            const { products, choices, options } = await find({ choices: { 'b-farbe': ['Sand'] } });
            expect(products.map(({ id }) => id)).toEqual(['Alva']);
            expect(choices[0]?.options.map(({ count }) => count)).toEqual([2, 1, 1]);
            expect(options.manufacturer).toEqual([
                { value: 'Lohmark', label: 'Lohmark', count: 0 },
                { value: 'Nordglut', label: 'Nordglut', count: 1 },
                { value: 'Nordgruppe', label: 'Nordgruppe', count: 0 },
            ]);
        });

        it('offers a choice once when it is basic for some products and an extra for others', async () => {
            const pipe = choice('rohr', 'Anschluss', 'Oben', 'Hinten');
            const offers = async (...configurations: Partial<IProductConfiguration>[]) => {
                const website = new StaticWebsiteContent({
                    ...({ categories: [], sites: [], images: {} } as unknown as IWebsiteData),
                    products: configurations.map((values, index) => product(`Ofen ${index}`, { configuration: configuration(values) })),
                });
                const search = { text: 'ofen', filters: {}, sort: 'name' } as const;
                const { choices } = await website.searchProducts(search);
                const { total } = await website.searchProducts({ ...search, choices: { 'b-rohr': ['Oben'] } });
                return { names: choices.map(({ name }) => name), counts: choices[0]?.options.map(({ count }) => count), total };
            };
            expect(await offers({ base: [pipe] }, { options: [pipe] })).toEqual({ names: ['b-rohr'], counts: [2, 2], total: 2 });
            expect((await offers({ base: [pipe], options: [pipe] }, { options: [pipe] })).names).toEqual(['b-rohr', 'o-rohr']);
            expect((await offers({ base: [pipe] }, { options: [{ ...pipe, label: 'Rohrfarbe' }] })).names).toEqual(['b-rohr', 'o-rohr']);
        });

        it('combines the values of one choice with "or" and ignores nothing else', async () => {
            expect(await ids({ choices: { 'b-farbe': ['Sand', 'Grau'] } })).toEqual(['Alva', 'Kubo']);
            expect(await ids({ choices: { 'b-farbe': ['Sand', 'Grau'] }, filters: { manufacturer: ['Nordgruppe'] } })).toEqual(['Kubo']);
            expect(await ids({ choices: { 'b-unbekannt': ['Sand'] } })).toEqual([]);
        });

        describe('in a large catalog', () => {
            const offers = (...keys: string[]) => ({ configuration: configuration({ base: keys.map((key) => choice(key, key, 'Ja', 'Nein')) }) });
            const large = (products: readonly IProduct[]) => {
                const website = new StaticWebsiteContent({ categories: [], sites: [], images: {}, products } as unknown as IWebsiteData);
                return async (values: object) => (await website.searchProducts({ text: '', filters: {}, sort: 'name', ...values })).choices;
            };
            const names = (choices: readonly { readonly name: string }[]) => choices.map(({ name }) => name);
            const many = (count: number, values: (index: number) => Partial<IProduct>) =>
                Array.from({ length: count }, (_, index) => product(`Ofen ${index}`, values(index)));

            it('offers no choice before the visitor searches or filters', async () => {
                const choices = large(many(20, () => offers('farbe')));
                expect(await choices({})).toEqual([]);
                expect(await choices({ text: '  ', filters: { category: [] }, choices: { 'b-farbe': [] } })).toEqual([]);
                expect(names(await choices({ text: 'ofen' }))).toEqual(['b-farbe']);
                expect(names(await choices({ filters: { category: ['kaminofen'] } }))).toEqual(['b-farbe']);
            });

            it('offers only what every tenth found product lets visitors choose', async () => {
                const choices = large(many(40, (index) => offers(...(index < 4 ? ['haeufig'] : []), ...(index < 3 ? ['selten'] : []))));
                expect(names(await choices({ text: 'ofen' }))).toEqual(['b-haeufig']);
            });

            it('offers the eight most common choices in the order of the catalog', async () => {
                const keys = Array.from({ length: 12 }, (_, index) => `wahl-${String(index).padStart(2, '0')}`);
                const choices = large(many(12, (index) => offers(...keys.filter((_, position) => position >= index))));
                expect(names(await choices({ text: 'ofen' }))).toEqual(keys.slice(4).map((key) => `b-${key}`));
            });

            it('keeps what the visitor chose, even when few products offer it', async () => {
                const keys = Array.from({ length: 9 }, (_, index) => `wahl-${index}`);
                const choices = large(many(40, (index) => offers(...keys, ...(index === 0 ? ['selten'] : []))));
                const found = names(await choices({ choices: { 'b-selten': ['Ja'] } }));
                expect(found).toHaveLength(8);
                expect(found).toContain('b-selten');
            });

            it('offers a choice with too many values only when fewer of them are left', async () => {
                const choices = large(
                    many(25, (index) => ({
                        manufacturer: index < 12 ? 'Nordglut' : 'Lohmark',
                        configuration: configuration({ base: [choice('ausfuehrung', 'Ausführung', `Nummer ${index}`)] }),
                    })),
                );
                expect(await choices({ text: 'ofen' })).toEqual([]);
                expect((await choices({ filters: { manufacturer: ['Nordglut'] } }))[0]?.options).toHaveLength(12);
                expect((await choices({ choices: { 'b-ausfuehrung': ['Nummer 3'] } }))[0]?.options).toEqual([
                    { value: 'Nummer 3', label: 'Nummer 3', count: 1 },
                ]);
            });
        });

        it('finds a product by the size of one version and by the type of a document', async () => {
            expect(await ids({ filters: { width: ['Über 60 bis 90 cm'] } })).toEqual(['Alva']);
            expect(await ids({ text: 'bedienungsanleitung' })).toEqual(['Öko']);
        });
    });

    it('uses the position of a site instead of its postcode when it is known', async () => {
        const sites = new StaticWebsiteContent({
            ...({ products: [], categories: [], images: {} } as unknown as IWebsiteData),
            sites: [site('nah', '80000'), { ...site('genau', '20000'), latitude: 48.8, longitude: 9.2 }],
        });
        expect((await sites.nearestSite('70173'))?.id).toBe('genau');
    });

    it('names the distance as soon as the positions of postcodes are known', async () => {
        const places: Readonly<Record<string, readonly IPosition[]>> = {
            '1010': [{ latitude: 48.21, longitude: 16.37 }],
            // Austria and Switzerland share this one.
            '6300': [
                { latitude: 47.49, longitude: 12.06 },
                { latitude: 47.17, longitude: 8.52 },
            ],
            '8001': [{ latitude: 47.37, longitude: 8.54 }],
        };
        const source = { name: 'Beispiel', url: 'https://example.com' };
        const sites = new StaticWebsiteContent(
            { ...({ products: [], categories: [], images: {} } as unknown as IWebsiteData), sites: [site('wien', '1010'), site('zuerich', 'CH-8001')] },
            { source, find: (postcode) => places[postcode] ?? [] },
        );
        expect(await sites.nearestSite('6300')).toMatchObject({ id: 'zuerich', distance: 22 });
        expect(await sites.nearestSite('1010')).toMatchObject({ id: 'wien', distance: 0 });
        expect(await sites.nearestSite('70173')).toBeUndefined();
        expect(sites.postcodeSource).toEqual(source);
        expect(await content.nearestSite('75000')).not.toHaveProperty('distance');
        expect(content.postcodeSource).toBeUndefined();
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
