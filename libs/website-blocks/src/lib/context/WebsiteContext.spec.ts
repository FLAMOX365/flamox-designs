// #region Imports

import type { IImage, IPage, IWebsite, IWebsiteContent, WebsiteRoutes, WebsiteVisit } from '@flamox365/website-model';
import { describe, expect, it } from 'vitest';
import { WebsiteContext } from './WebsiteContext.js';

// #endregion

const images: Readonly<Record<string, IImage>> = {
    drawing: { src: '/zeichnung.svg', alt: '' },
    showroom: { src: '/ausstellung.webp', alt: '' },
};
const page = (id: string, values: Partial<IPage> = {}) =>
    ({ id, kind: id, name: id, title: id, description: '', enabled: true, blocks: [], ...values }) as unknown as IPage;

async function load(shown: IPage, home: IPage = page('home')): Promise<WebsiteContext> {
    const content = {
        company: () => Promise.resolve({ name: 'Ofenstudio' }),
        categories: () => Promise.resolve([]),
        sites: () => Promise.resolve([]),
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
        expect(description.length).toBeLessThanOrEqual(162);
        expect(description).toMatch(/ (?:Wir|beraten|dich|gern|in|unserer|Ausstellung\.) …$/u);
        expect((await load(page('contact', { description: 'Kurz und gut.' }))).description).toBe('Kurz und gut.');
    });

    it('shares the image of the home page when the page has no photo of its own', async () => {
        const home = page('home', { image: 'showroom' });
        expect(await (await load(page('contact', { image: 'drawing' }), home)).shareImage()).toBe(images['showroom']);
        expect(await (await load(page('contact'))).shareImage()).toBeUndefined();
    });
});
