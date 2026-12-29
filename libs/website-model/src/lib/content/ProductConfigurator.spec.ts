// #region Imports

import { describe, expect, it } from 'vitest';
import type { IProductConfiguration, IProductSelection } from './IProductConfiguration.js';
import { ProductConfigurator, selectionValues } from './ProductConfigurator.js';

// #endregion

const choice = (key: string, values: Readonly<Record<string, number>>) => ({
    key,
    label: key.toUpperCase(),
    values: Object.entries(values).map(([value, surcharge]) => ({ key: value, label: value, surcharge })),
});
/** The same product and the same prices secure the configurator of the catalog in FLAMOX365. */
const configuration: IProductConfiguration = {
    vatRatePercent: 19,
    base: [choice('size', { small: 0, large: 0 }), choice('side', { left: 0, right: 0 })],
    options: [choice('color', { black: 0, pearl: 100.005 }), choice('door', { steel: 0, glass: 249.99 })],
    basePrices: [
        { matches: { size: 'small' }, price: 1999.95 },
        { matches: { size: 'large' }, price: 2499.95 },
        { matches: { size: 'large', side: 'right' }, price: 2599.95 },
    ],
    rules: [
        { base: { size: ['small'] }, options: {}, all: [{ choice: 'door', values: ['steel'] }], any: [], surcharge: null },
        { base: { size: ['large'] }, options: { color: ['pearl'], door: ['glass'] }, all: [], any: [], surcharge: 300 },
    ],
    combinations: null,
    images: [
        { matches: { color: 'pearl' }, image: { src: '/pearl.webp', alt: '' } },
        { matches: { color: 'pearl', size: 'large' }, image: { src: '/pearl-large.webp', alt: '' } },
    ],
};
const select = (size: string, side: string, color: string, door: string): IProductSelection => ({ base: { size, side }, options: { color, door } });
const configurator = new ProductConfigurator(configuration);

describe('ProductConfigurator', () => {
    it.each([
        ['the price of the base', select('small', 'left', 'black', 'steel'), 2379.94],
        ['the most precise base price', select('large', 'right', 'black', 'steel'), 3093.94],
        ['all surcharges', select('large', 'left', 'black', 'glass'), 3272.43],
        ['a surcharge that is rounded with the net price', select('small', 'left', 'pearl', 'steel'), 2498.95],
        ['the surcharge of a rule instead of the sum', select('large', 'left', 'pearl', 'glass'), 3331.94],
    ])('calculates %s', (_, selection, expected) => {
        expect(configurator.price(selection)).toBe(expected);
    });

    it('has no price for a selection that breaks a rule, is incomplete or unknown', () => {
        expect(configurator.price(select('small', 'left', 'black', 'glass'))).toBeUndefined();
        expect(configurator.price({ base: { size: 'small' }, options: { color: 'black', door: 'steel' } })).toBeUndefined();
        expect(configurator.price(select('huge', 'left', 'black', 'steel'))).toBeUndefined();
    });

    it('rejects two rules that replace the surcharges differently', () => {
        const rule = { base: {}, options: { color: ['pearl'] }, all: [], any: [] };
        const ambiguous = new ProductConfigurator({
            ...configuration,
            rules: [
                { ...rule, surcharge: 10 },
                { ...rule, surcharge: 20 },
            ],
        });
        expect(ambiguous.price(select('large', 'left', 'pearl', 'steel'))).toBeUndefined();
        expect(ambiguous.price(select('large', 'left', 'black', 'steel'))).toBe(2974.94);
    });

    it('suggests the cheapest base and ignores unknown values of an old address', () => {
        expect(configurator.complete()).toEqual(select('small', 'left', 'black', 'steel'));
        expect(configurator.complete({ 'o-color': 'green', 'b-side': 'right', 'b-weight': '5' })).toEqual(select('small', 'right', 'black', 'steel'));
    });

    it('adapts a selection until every rule is fulfilled and keeps the value that comes first', () => {
        expect(configurator.complete({ 'b-size': 'small', 'o-door': 'glass' })).toEqual(select('small', 'left', 'black', 'steel'));
        expect(configurator.complete({ 'o-door': 'glass', 'b-size': 'small' })).toEqual(select('large', 'left', 'black', 'glass'));
    });

    it('offers only combinations that exist', () => {
        const combinations = [select('small', 'left', 'black', 'steel'), select('large', 'right', 'pearl', 'steel')];
        const limited = new ProductConfigurator({ ...configuration, combinations });
        expect(limited.price(select('large', 'left', 'black', 'steel'))).toBeUndefined();
        expect(limited.complete({ 'o-color': 'pearl', 'b-size': 'small', 'b-side': 'left' })).toEqual(combinations[1]);
        expect(new ProductConfigurator({ ...configuration, combinations: [] }).complete()).toBeUndefined();
    });

    it('keeps basic choices and options with the same key apart', () => {
        expect(selectionValues({ base: { size: 'a' }, options: { size: 'b' } })).toEqual({ 'b-size': 'a', 'o-size': 'b' });
    });

    it('describes the selection and finds its best image', () => {
        expect(configurator.describe(select('large', 'left', 'pearl', 'steel'))).toEqual(['SIZE: large', 'SIDE: left', 'COLOR: pearl', 'DOOR: steel']);
        expect(configurator.image(select('large', 'left', 'pearl', 'steel'))?.src).toBe('/pearl-large.webp');
        expect(configurator.image(select('large', 'left', 'black', 'steel'))).toBeUndefined();
    });
});
