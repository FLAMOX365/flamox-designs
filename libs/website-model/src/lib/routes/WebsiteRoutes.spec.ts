// #region Imports

import { describe, expect, it } from 'vitest';
import { websiteTemplates } from '../templates/websiteTemplates.js';
import type { IWebsite } from '../website/IWebsite.js';
import { WebsiteRoutes } from './WebsiteRoutes.js';
import { WebsiteTarget } from './WebsiteTarget.js';

// #endregion

const template = websiteTemplates[0];
if (!template) throw new Error('There is no template.');
const website = template.create({});
const without = (id: string): IWebsite => ({ ...website, pages: website.pages.map((page) => (page.id === id ? { ...page, enabled: false } : page)) });
const resolve = (routes: WebsiteRoutes, address: string) => routes.resolve(new URL(address, 'https://example.com'));

describe('WebsiteRoutes', () => {
    it.each(['', '/ofenhaus'])('finds every page again below "%s"', (basePath) => {
        const routes = new WebsiteRoutes(website, { basePath });
        const listed = website.pages.filter((page) => page.enabled).map((page) => [page.id, routes.page(page.id)] as const);
        for (const [id, address] of listed) {
            const visit = resolve(routes, address ?? '');
            // A record page shares its address with the list until a record follows.
            if (visit?.page.id !== id) expect(website.pages.find((page) => page.id === id)?.slug).toBe(visit?.page.slug);
        }
        expect(resolve(routes, basePath || '/')?.page.id).toBe('home');
        // A relative address would lead elsewhere from the page of a record.
        expect(listed.filter(([, address]) => !address?.startsWith(`${basePath}/`) && address !== basePath)).toEqual([]);
    });

    it('finds a record whose identifier needs encoding', () => {
        const routes = new WebsiteRoutes(website);
        const address = routes.href(WebsiteTarget.record('product', 'öfen/50%')) ?? '';
        const visit = resolve(routes, address);
        expect([visit?.page.id, visit?.recordId]).toEqual(['product', 'öfen/50%']);
    });

    it('never leads to a page without anything to show, but still finds it for the designer', () => {
        const empty = new WebsiteRoutes(website, { references: { projects: [], people: [], posts: [{ value: 'holz', label: 'Holz lagern' }] } });
        expect([empty.href('projects'), empty.href('team'), empty.isBlank('projects')]).toEqual([undefined, undefined, true]);
        expect([empty.isBlank('home'), empty.isBlank('imprint'), empty.isBlank('project'), empty.href('guide')]).toEqual([false, false, false, '/guide']);
        const withoutExhibits = new WebsiteRoutes(website, { references: { products: [{ value: 'a', label: 'A' }], exhibits: [], sites: [] } });
        expect(['products', 'exhibition', 'sites', 'contact'].map((id) => withoutExhibits.isBlank(id))).toEqual([false, true, true, false]);
        expect(resolve(empty, '/projects')?.page.id).toBe('projects');
        expect(new WebsiteRoutes(website).href('projects')).toBe('/projects');
    });

    it('never leads to a disabled page', () => {
        const address = new WebsiteRoutes(website).href('products') ?? '';
        const routes = new WebsiteRoutes(without('products'));
        expect(routes.href('products')).toBeUndefined();
        expect(routes.href('category:kamin')).toBeUndefined();
        expect(resolve(routes, address)).toBeUndefined();
    });

    it('carries the parameters of a preview along', () => {
        const routes = new WebsiteRoutes(website, { parameters: { vorschau: '1' } });
        expect(new URL(routes.href('category:kamin') ?? '', 'https://example.com').search).toBe('?vorschau=1&bauart=kamin');
    });

    it('only offers ways to get in touch that exist', () => {
        const routes = new WebsiteRoutes(website);
        expect(['booking', 'phone', 'email'].map((target) => routes.href(target))).toEqual([undefined, undefined, undefined]);
        const company = { phone: '030 / 123-45', email: 'info@example.com' };
        const complete = new WebsiteRoutes(website, { bookingUrl: '/termin' });
        expect(['booking', 'phone', 'email'].map((target) => complete.href(target, company))).toEqual(['/termin', 'tel:03012345', 'mailto:info@example.com']);
    });

    it('leads to a complete address of its own and to nothing else', () => {
        const routes = new WebsiteRoutes(website, { parameters: { vorschau: '1' } });
        const addresses = ['https://example.com/a?b=c', 'www.example.com', '', 'javascript:alert(1)', 'products'];
        expect(addresses.map((address) => routes.href(WebsiteTarget.link(address)))).toEqual([
            'https://example.com/a?b=c',
            'https://www.example.com/',
            undefined,
            undefined,
            undefined,
        ]);
    });

    it.each(['https://example.com', '//example.com', 'javascript:alert(1)', '../anmelden', ''])('ignores the free address "%s"', (target) => {
        expect(new WebsiteRoutes(website).href(target)).toBeUndefined();
    });

    it.each(['/%E0%A4%A', '/stoves/alva/more', '/unknown'])('knows no page at %s', (address) => {
        expect(resolve(new WebsiteRoutes(website), address)).toBeUndefined();
    });
});
