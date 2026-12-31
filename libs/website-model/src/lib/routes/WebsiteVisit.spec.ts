// #region Imports

import { describe, expect, it } from 'vitest';
import { websiteTemplates } from '../templates/websiteTemplates.js';
import { WebsiteVisit } from './WebsiteVisit.js';

// #endregion

const page = websiteTemplates[0]?.create({ companyName: 'Ofenhaus Müller' }).pages[0];
if (!page) throw new Error('There is no page.');
const visit = (parameters: string) => new WebsiteVisit(page, '', new URLSearchParams(parameters));

describe('WebsiteVisit', () => {
    it('reads search, filters and order', () => {
        expect(visit('suche=+Alva+&marke=Nordglut&marke=Lohmark&marke=&sortierung=price&b-farbe=schwarz&b-farbe=grau').productSearch('new')).toEqual({
            choices: { 'b-farbe': ['schwarz', 'grau'] },
            text: 'Alva',
            sort: 'price',
            filters: {
                category: [],
                manufacturer: ['Nordglut', 'Lohmark'],
                series: [],
                power: [],
                width: [],
                height: [],
                depth: [],
                price: [],
                flue: [],
                glass: [],
                energy: [],
                feature: [],
                site: [],
            },
        });
    });

    it('falls back to the order of the block', () => {
        expect(visit('sortierung=drop').productSearch('name').sort).toBe('name');
        expect(visit('').productSearch('drop').sort).toBe('new');
    });

    it.each([
        ['', 1],
        ['seite=3', 3],
        ['seite=0', 1],
        ['seite=-2', 1],
        ['seite=1.5', 1],
        ['seite=drop', 1],
    ])('reads the page of the list from "%s"', (parameters, expected) => {
        expect(visit(parameters).listPage).toBe(expected);
    });

    it('compares at most three different products', () => {
        expect(visit('vergleich=a,b,a,,c,d').compared).toEqual(['a', 'b', 'c']);
    });

    it('stops at the first answer that does not exist', () => {
        expect(visit('antwort=1&antwort=9&antwort=0').answers).toEqual([1]);
        expect(visit('antwort=-1').answers).toEqual([]);
    });

    it('limits what an address can carry', () => {
        expect(visit(`suche=${'a'.repeat(5000)}`).searchText).toHaveLength(100);
    });
});
