// #region Imports

import { WebsiteContext, WebsitePage } from '@flamox365/website-blocks';
import { blockDefinition, designs, StaticWebsiteContent, WebsiteIntl, websiteTemplates, type BlockType, type IWebsite } from '@flamox365/website-model';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import { sampleData } from './content.js';
import { ShowcaseWebsite } from './ShowcaseWebsite.js';

// #endregion

const origin = 'https://example.com';
let container: AstroContainer;

const render = (context: WebsiteContext, url: URL) =>
    container.renderToString(WebsitePage as never, { props: { context, origin }, partial: false, request: new Request(url) });
const count = (html: string, pattern: RegExp) => html.match(pattern)?.length ?? 0;
const load = async (path: string) => {
    const url = new URL(path, origin);
    const context = await ShowcaseWebsite.find(url)?.context(url);
    if (!context) throw new Error(`There is no page at ${path}.`);
    return { url, context };
};

/** Names everything that must never appear on a page. */
function problems(html: string): string[] {
    const text = html.replaceAll(/<(script|style)[\s\S]*?<\/\1>/gu, '');
    const ids = [...text.matchAll(/ id="([^"]+)"/gu)].map(([, id]) => id);
    return [
        ...['undefined', 'NaN', '[object'].filter((word) => text.includes(word)),
        ...(count(text, /<h1[ >]|aria-level="1"/gu) === 1 ? [] : ['not exactly one main heading']),
        ...ids.filter((id, index) => ids.indexOf(id) !== index).map((id) => `duplicate id ${id}`),
        ...(/<img(?![^>]* alt)[^>]*>/u.test(text) ? ['an image without alternative text'] : []),
        ...(text.includes('href=""') ? ['an empty link'] : []),
    ];
}

/** Finds links that only change what the same page shows, but would load the whole page for that. */
function reloads(html: string, path: string): string[] {
    const exchanged = [...html.matchAll(/ data-exchange(?:="([^"]*)")?/gu)].flatMap(([, names = '']) => names.split(' '));
    return [...html.matchAll(/ href="([^"]+)"/gu)]
        .map(([, href = '']) => new URL(href.replaceAll('&#38;', '&').replaceAll('&amp;', '&'), `${origin}${path}`))
        .filter(({ pathname, search }) => pathname === path && search !== '')
        .filter(({ searchParams }) => !exchanged.includes('') && !exchanged.some((name) => searchParams.has(name)))
        .map(({ search }) => `${search} loads the page again`);
}

/** Opens every page that is reachable from the home page. */
async function visitAll(home: string): Promise<{ readonly pages: number; readonly problems: readonly string[] }> {
    const paths = [home];
    const found: string[] = [];
    for (const path of paths) {
        const url = new URL(path, origin);
        const context = await ShowcaseWebsite.find(url)?.context(url);
        if (!context) {
            found.push(`${path}: a dead link`);
            continue;
        }
        const html = await render(context, url);
        found.push(...[...problems(html), ...reloads(html, path)].map((problem) => `${path}: ${problem}`));
        for (const [, href = ''] of html.matchAll(/ href="([^"#?]+)/gu)) if (href.startsWith(`${home}/`) && !paths.includes(href)) paths.push(href);
    }
    return { pages: paths.length, problems: found };
}

beforeAll(async () => {
    container = await AstroContainer.create();
});

describe('WebsitePage', () => {
    it.each(websiteTemplates.flatMap(({ id }) => designs.map((design) => `/${id}/${design.id}`)))(
        'shows every page of %s without a dead link',
        async (home) => {
            const result = await visitAll(home);
            expect(result.problems).toEqual([]);
            expect(result.pages).toBeGreaterThan(5);
        },
        30_000,
    );

    it('never treats a text as markup', async () => {
        const { url, context } = await load('/studio/stage');
        const attack = '"><img src=x onerror=alert(1)>';
        const poisoned = JSON.parse(
            JSON.stringify(context.website, (key, value: unknown) => (['title', 'lead', 'text', 'name', 'question', 'answer'].includes(key) ? attack : value)),
        ) as IWebsite;
        const page = poisoned.pages.find((candidate) => candidate.id === 'home');
        const poisonedContext = await WebsiteContext.load({
            website: poisoned,
            content: context.content,
            routes: context.routes,
            visit: Object.assign(Object.create(Object.getPrototypeOf(context.visit) as object), context.visit, { page }),
        });
        const html = await render(poisonedContext as WebsiteContext, url);
        expect(html).toContain('&lt;img src=x');
        // Inside of quotes only a quotation mark would be dangerous.
        expect(html.replaceAll(/="[^"]*"/gu, '')).not.toContain('<img src=x');
    });

    it('keeps identifiers and the connection to the designer away from visitors', async () => {
        const visitor = await load('/studio/stage');
        expect(await render(visitor.context, visitor.url)).not.toMatch(/data-block=|data-preview-origin=/u);
        const designer = await load('/studio/stage?preview=1');
        expect(await render(designer.context, designer.url)).toMatch(/data-preview-origin="https:\/\/example\.com"[\s\S]*data-block=/u);
    });

    it('shows an empty section only in the designer', async () => {
        const withEmptyVideo = async (path: string) => {
            const { url, context } = await load(path);
            const block = { id: 'film', type: 'video' as BlockType, enabled: true, properties: blockDefinition('video').createProperties() };
            Object.assign(context.page, { blocks: [...context.page.blocks, block] });
            return render(context, url);
        };
        expect(await withEmptyVideo('/studio/stage')).not.toContain('block-empty');
        expect(await withEmptyVideo('/studio/stage?preview=1')).toContain('block-empty');
    });

    it('shows every record while none is selected and hides the section without any', async () => {
        const { url, context } = await load('/studio/stage/guide');
        for (const block of context.page.blocks) if (block.type === 'guide') Object.assign(block.properties, { picked: [] });
        const posts = await context.content.posts();
        const html = await render(context, url);
        expect(posts.length).toBeGreaterThan(1);
        expect(posts.filter(({ id }) => !html.includes(`/guide/${id}"`))).toEqual([]);

        const withoutPosts = await WebsiteContext.load({
            website: context.website,
            content: Object.assign(Object.create(context.content) as typeof context.content, { posts: async () => [] }),
            routes: context.routes,
            visit: context.visit,
        });
        expect(await render(withoutPosts as WebsiteContext, url)).not.toContain('block-guide');
    });

    it('describes sites, products and articles to search engines', async () => {
        const entries = async (path: string) => {
            const { url, context } = await load(path);
            const [, json = '{}'] = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/u.exec(await render(context, url)) ?? [];
            return (JSON.parse(json) as { '@graph'?: readonly Record<string, unknown>[] })['@graph'] ?? [];
        };
        const types = (graph: readonly Record<string, unknown>[]) => graph.map((entry) => entry['@type']);
        const home = await entries('/studio/stage');
        expect(types(home)).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'HomeGoodsStore']));
        expect(home.find((entry) => entry['@type'] === 'HomeGoodsStore')).toMatchObject({
            address: { addressLocality: 'Sampletown', addressCountry: 'DE' },
            openingHoursSpecification: expect.arrayContaining([expect.objectContaining({ opens: '10:00', closes: '18:00' })]) as unknown,
        });
        expect(types(await entries('/studio/stage/stoves/alva?prices=on'))).toEqual(expect.arrayContaining(['Product', 'BreadcrumbList']));
        // Search engines reject a product without a price.
        expect(types(await entries('/studio/stage/stoves/alva?prices=off'))).not.toContain('Product');
        expect(await entries('/studio/stage?preview=1')).toEqual([]);
    });

    it('shows prices only when the website asks for them', async () => {
        const path = '/studio/stage/stoves/alva';
        const shown = await load(`${path}?prices=on`);
        const hidden = await load(`${path}?prices=off`);
        expect(await render(shown.context, shown.url)).toMatch(/€\d/u);
        expect(await render(hidden.context, hidden.url)).not.toMatch(/€\d/u);
    });

    it('contacts nobody else before the visitor agrees', async () => {
        for (const path of ['/studio/stage', '/studio/stage/stoves/alva', '/sites/stage/locations']) {
            const { url, context } = await load(path);
            const html = await render(context, url);
            const sources = [...html.matchAll(/<(?:script|img|iframe|link|source)[^>]* (?:src|srcset|href)="(https?:[^"]+)"/gu)].map(
                ([, address = '']) => address,
            );
            expect(sources.filter((address) => !address.startsWith(origin))).toEqual([]);
            expect(html).not.toContain('<iframe');
        }
    });

    it('speaks the language of the application', async () => {
        const { url, context } = await load('/studio/stage/stoves');
        const { website, content, routes, visit } = context;
        const intl = new WebsiteIntl('de').assign({ 'productListing.newestFirst': 'Neueste zuerst', 'header.mainMenu': 'Hauptmenü' });
        const translated = await WebsiteContext.load({ website, content, routes, visit, intl });
        if (!translated) throw new Error('The page is missing.');
        const html = await render(translated, url);
        for (const text of ['<html lang="de"', 'Neueste zuerst', 'Hauptmenü', 'id="website-labels"']) expect(html).toContain(text);
        for (const text of ['Newest first', 'Main menu']) expect(html).not.toContain(text);
    });

    it('leads to the calendar of a person and shares the chosen image', async () => {
        const { url, context } = await load('/studio/stage/team');
        const { website, content, routes, visit } = context;
        const image = { src: '/media/team.jpg', alt: 'Our team' };
        const own = Object.assign(Object.create(content) as typeof content, {
            image: (id: string) => Promise.resolve(id === 'team' ? image : undefined),
            people: async () =>
                (await content.people()).map((person, index) => (index ? person : { ...person, bookingUrl: 'https://example.com/appointment/one' })),
        });
        const shared = await WebsiteContext.load({ website, content: own, routes, visit: Object.assign(visit, { page: { ...visit.page, image: 'team' } }) });
        if (!shared) throw new Error('The page is missing.');
        const html = await render(shared, url);
        expect(html).toContain('href="https://example.com/appointment/one"');
        expect(html).toContain('<meta property="og:image" content="https://example.com/media/team.jpg">');
    });

    it('shows the same logo in the header and the footer, and the name as long as there is none', async () => {
        const { url, context } = await load('/studio/stage');
        const logos = async (values: object) => {
            Object.assign(context.website.globals.header.properties, { brandName: 'Stove House', logo: 'sign', logoImage: '', logoDarkImage: '', ...values });
            return (await render(context, url)).match(/<a[^>]* class="logo[\s\S]*?<\/a>/gu) ?? [];
        };
        for (const logo of await logos({ logoImage: 'unknown' })) expect(logo).toMatch(/Stove House<\/span>/u);
        const pictures = await logos({ logoImage: 'logo', logoDarkImage: 'logo-dark' });
        expect(pictures).toHaveLength(2);
        for (const logo of pictures) {
            expect(logo.match(/<img/gu)).toHaveLength(2);
            expect(logo).toContain('aria-label="Stove House');
            expect(logo).not.toContain('Stove House</span>');
        }
        for (const logo of await logos({ logoDarkImage: 'logo-dark' })) expect(logo.match(/<img/gu)).toHaveLength(1);
    });

    it('keeps the prices of a description away from a website without prices', async () => {
        const describe = async (prices: string) => {
            const path = `/studio/stage/stoves/alva?prices=${prices}`;
            const { url, context } = await load(path);
            const [alva] = await context.content.products(['alva']);
            const content = Object.assign(Object.create(context.content) as typeof context.content, {
                products: async () => [{ ...alva, description: 'A slim stove. With storage it costs 4.990 € more.' }],
            });
            const { website, routes, visit } = context;
            return render((await WebsiteContext.load({ website, content, routes, visit })) as WebsiteContext, url);
        };
        expect(await describe('on')).toContain('4.990 €');
        const hidden = await describe('off');
        expect(hidden).toContain('A slim stove.');
        expect(hidden).not.toContain('4.990');
    });

    it('shows a filter without values only in the designer', async () => {
        const withoutProducts = async (path: string) => {
            const { url, context } = await load(path);
            const { website, routes, visit } = context;
            const content = new StaticWebsiteContent({ ...sampleData, products: [] });
            const editing = path.includes('preview') ? { parentOrigin: origin } : undefined;
            return render((await WebsiteContext.load({ website, content, routes, visit, editing })) as WebsiteContext, url);
        };
        for (const design of ['stage', 'split']) {
            expect(await withoutProducts(`/studio/${design}/stoves`)).not.toContain('Heat output');
            expect(await withoutProducts(`/studio/${design}/stoves?preview=1`)).toContain('Heat output');
        }
    });

    it('answers an unknown address with nothing', async () => {
        for (const path of ['/studio/stage/stoves/unknown', '/studio/stage/unknown']) {
            const url = new URL(path, origin);
            expect(await ShowcaseWebsite.find(url)?.context(url)).toBeUndefined();
        }
    });
});
