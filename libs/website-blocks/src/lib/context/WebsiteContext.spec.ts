// #region Imports

import type { IImage, IPage, ISite, IWebsite, IWebsiteContent, WebsiteRoutes, WebsiteVisit } from '@flamox365/website-model';
import { describe, expect, it } from 'vitest';
import { WebsiteContext } from './WebsiteContext.js';

// #endregion

const images: Readonly<Record<string, IImage>> = {
    drawing: { src: '/zeichnung.svg', alt: '' },
    showroom: { src: '/ausstellung.webp', alt: '' },
};
const page = (id: string, values: Partial<IPage> = {}) =>
    ({ id, kind: id, name: id, title: '', description: '', enabled: true, blocks: [], ...values }) as unknown as IPage;

const berlin = { id: 'berlin', name: 'Berlin', area: [] } as unknown as ISite;

async function load(shown: IPage, home: IPage = page('home'), sites: readonly ISite[] = []): Promise<WebsiteContext> {
    const content = {
        company: () => Promise.resolve({ name: 'Ofenstudio' }),
        categories: () => Promise.resolve([]),
        sites: () => Promise.resolve(sites),
        image: (id: string) => Promise.resolve(images[id]),
    } as unknown as IWebsiteContent;
    const context = await WebsiteContext.load({
        website: { pages: [home, shown], settings: {}, texts: {} } as unknown as IWebsite,
        content,
        routes: { isBlank: () => false } as unknown as WebsiteRoutes,
        visit: { page: shown, recordId: '' } as unknown as WebsiteVisit,
    });
    if (!context) throw new Error('The page is missing.');
    return context;
}

describe('WebsiteContext', () => {
    it('ends the description for search engines after a whole word', async () => {
        const { description } = await load(page('contact', { description: 'Wir beraten dich gern in unserer Ausstellung. '.repeat(6) }));
        expect(description.length).toBeLessThanOrEqual(160);
        expect(description).toMatch(/ (?:Wir|beraten|dich|gern|in|unserer|Ausstellung\.) …$/u);
        expect((await load(page('contact', { description: 'Kurz und gut.' }))).description).toBe('Kurz und gut.');
    });

    it('writes title and description itself until the organization has own words', async () => {
        const contact = page('contact', { name: 'Kontakt' });
        const automatic = await load(contact, undefined, [berlin]);
        expect(automatic.title).toBe('Kontakt in Berlin | Ofenstudio');
        expect(automatic.description).toMatch(/Ofenstudio, Berlin$/u);
        expect((await load(page('home'), undefined, [berlin])).title).toBe('Stoves and fireplaces in Berlin | Ofenstudio');
        expect((await load(page('imprint', { name: 'Impressum', kind: 'legal' }), undefined, [berlin])).title).toBe('Impressum | Ofenstudio');
        const own = await load({ ...contact, title: 'So erreichst du uns' }, undefined, [berlin]);
        expect(own.title).toBe('So erreichst du uns');
        // The designer still offers what applies without own words.
        expect(await own.suggestSearch()).toMatchObject({ title: automatic.title, description: automatic.description });
    });

    it('keeps a page out of search engines when the organization turned it off', async () => {
        expect((await load(page('contact'))).isInSearch).toBe(true);
        expect((await load(page('contact', { inSearch: false }))).isInSearch).toBe(false);
    });

    it('shares the image of the home page when the page has no photo of its own', async () => {
        const home = page('home', { image: 'showroom' });
        expect(await (await load(page('contact', { image: 'drawing' }), home)).shareImage()).toBe(images['showroom']);
        expect(await (await load(page('contact'))).shareImage()).toBeUndefined();
    });
});
