// #region Imports

import { describe, expect, it } from 'vitest';
import { blockDefinition } from '../blocks/blockDefinitions.js';
import { websiteTemplates } from '../templates/websiteTemplates.js';
import { designs } from '@flamox365/design-model';
import type { IWebsite } from './IWebsite.js';
import { pageDefinitions } from './pageDefinitions.js';
import { WebsiteFormat } from './WebsiteFormat.js';

// #endregion

type Values = Record<string, unknown>;

interface IStoredWebsite {
    readonly settings: Values;
    readonly globals: Readonly<Record<'consent' | 'header', { readonly properties: Values }>>;
    readonly pages: [IStoredPage, IStoredPage, ...IStoredPage[]];
}

interface IStoredPage {
    slug: string;
    readonly blocks: [IStoredBlock, IStoredBlock, ...IStoredBlock[]];
}

interface IStoredBlock {
    id: string;
    type: string;
    readonly enabled: boolean;
    readonly properties: Values;
}

const format = new WebsiteFormat();
const create = (template = websiteTemplates[0]) => {
    let count = 0;
    if (!template) throw new Error('There is no template.');
    return template.create({ createId: () => `block-${++count}` });
};
/** A stored website is plain JSON that somebody could have changed. */
const changed = (change: (website: IStoredWebsite) => void): unknown => {
    const website = structuredClone(create()) as unknown as IStoredWebsite;
    change(website);
    return website;
};

describe('WebsiteFormat', () => {
    it.each(websiteTemplates.flatMap((template) => designs.map((design) => ({ template, design }))))(
        'accepts the template $template.id in the design $design.id',
        ({ template, design }) => {
            const website = { ...create(template), settings: { ...create(template).settings, design: design.id } };
            expect(format.parse(JSON.parse(JSON.stringify(website)))).toEqual(website);
        },
    );

    it('fills a setting that did not exist when the website was saved', () => {
        const website = format.parse(changed(({ globals }) => delete globals.consent.properties['measure']));
        expect(website.globals.consent.properties.measure).toBe(false);
    });

    it('keeps the two fixed columns that a table had in older versions', () => {
        const stored = changed(({ pages }) => {
            const { columns: _, ...properties } = blockDefinition('comparisonTable').createProperties();
            const rows = [{ name: 'Sweep', first: 'Yes', second: 'No' }];
            pages[0].blocks.push({
                id: 'table',
                type: 'comparisonTable',
                enabled: true,
                properties: { ...properties, firstColumn: 'Basic', secondColumn: 'Full', rows },
            });
        });
        const table = format.parse(stored).pages[0]?.blocks.at(-1)?.properties;
        expect(table).toMatchObject({
            columns: [
                { id: 'first', name: 'Basic' },
                { id: 'second', name: 'Full' },
            ],
            rows: [{ name: 'Sweep', first: 'Yes', second: 'No', third: '' }],
        });
        expect(table).not.toHaveProperty('firstColumn');
    });

    it('shows the logo where an older website had the name on a sign', () => {
        const website = format.parse(changed(({ globals }) => (globals.header.properties['logo'] = 'plate')));
        expect(website.globals.header.properties.logo).toBe('sign');
    });

    it('adds a section that did not exist when the website was saved, but keeps it hidden', () => {
        const website = format.parse(changed(({ pages }) => pages[1].blocks.pop()));
        const structure = create().pages[1]?.blocks.map(({ type }) => type);
        expect(website.pages[1]?.blocks.map(({ type }) => type)).toEqual(structure);
        expect(website.pages[1]?.blocks.at(-1)?.enabled).toBe(false);
    });

    it.each<[string, (website: IStoredWebsite) => void]>([
        ['a color that could leave the style sheet', ({ settings }) => (settings['mainColor'] = 'red;}body{display:none')],
        ['an unknown design', ({ settings }) => (settings['design'] = 'other')],
        ['an unknown block', ({ pages }) => (pages[0].blocks[0].type = 'script')],
        ['a free address as destination', ({ pages }) => (pages[0].blocks[0].properties['actionTarget'] = 'https://example.com')],
        ['two blocks with the same identifier', ({ pages }) => (pages[0].blocks[1].id = pages[0].blocks[0].id)],
        ['a missing standard page', ({ pages }) => pages.splice(1, 1)],
        ['a page that appears twice', ({ pages }) => pages.push(pages[1])],
        ['a home page with its own address', ({ pages }) => (pages[0].slug = 'start')],
        ['a changed structure of a fixed page', ({ pages }) => pages[1].blocks.pop()],
        ['a block of another page on the home page', ({ pages }) => pages[0].blocks.push({ ...pages[1].blocks[0], id: 'moved' })],
    ])('rejects %s', (_name, change) => {
        expect(format.schema.safeParse(changed(change)).success).toBe(false);
    });

    it('keeps own words for visitor texts and refuses endless ones', () => {
        const website = websiteTemplates[0]?.create({});
        expect(new WebsiteFormat().parse(website).texts).toBeUndefined();
        const texts = { 'sites.advisor': 'Berät Sie hier' };
        expect(new WebsiteFormat().parse({ ...website, texts }).texts).toEqual(texts);
        expect(() => new WebsiteFormat().parse({ ...website, texts: { Merken: 'x'.repeat(401) } })).toThrow();
    });

    it('empties the titles and descriptions of older templates but keeps own words', () => {
        const website = create();
        const pages = website.pages.map((page, index) => ({
            ...page,
            title: index === 1 ? 'Kaminöfen zum Anfassen' : `${page.name} | Ofenhaus Müller`,
            description: pageDefinitions.find(({ id }) => id === page.id)?.description ?? '',
        }));
        const [home, products, ...rest] = new WebsiteFormat().parse({ ...website, pages }).pages;
        expect([home?.title, home?.description, products?.title, products?.description]).toEqual(['', '', 'Kaminöfen zum Anfassen', '']);
        expect(rest.some(({ title }) => title)).toBe(false);
    });

    it('accepts only a plain code to confirm the owner', () => {
        const withCode = (googleVerification: string) => format.schema.safeParse({ ...create(), search: { googleVerification } }).success;
        expect([withCode('abc_DEF-123'), withCode('"><script>')]).toEqual([true, false]);
    });

    it('names the enabled sections that have nothing to show', () => {
        const website = create();
        const [home, ...pages] = website.pages;
        const video = { id: 'film', type: 'video', enabled: true, properties: blockDefinition('video').createProperties() } as const;
        const withVideo = { ...website, pages: [{ ...home, blocks: [video] }, ...pages] } as IWebsite;
        expect(format.emptyBlocks(withVideo)).toContainEqual({ page: 'home', block: 'film', reason: 'video' });
        const hidden = { ...withVideo, pages: [{ ...home, blocks: [{ ...video, enabled: false }] }, ...pages] } as IWebsite;
        expect(format.emptyBlocks(hidden).map(({ block }) => block)).not.toContain('film');
    });
});
