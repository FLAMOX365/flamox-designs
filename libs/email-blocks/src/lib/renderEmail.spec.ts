// #region Imports

import {
    appearanceOptions,
    Color,
    cornerOptions,
    designs,
    findDesign,
    fonts,
    groundOptions,
    headingColorOptions,
    type IDesignOption,
    spacingOptions,
} from '@flamox365/design-model';
import { defaultEmailDesign, type EmailDesignSettings, EmailIntl, type IMailAreas, type MailBlock, NO_MAIL_AREAS } from '@flamox365/email-model';
import { describe, expect, it } from 'vitest';
import type { IEmailRenderInput } from './IEmailRenderInput.js';
import { renderEmail } from './renderEmail.js';

// #endregion

const PICTURE_ID = '11111111-1111-4111-8111-111111111111';
/** Gmail drops the whole style element beyond this size. */
const GMAIL_STYLE_LIMIT = 16_384;
const DESIGN_IDS = designs.map(({ id }) => id);

/** One of every content element, each with a text of its own. */
const BLOCKS: ReadonlyArray<MailBlock> = [
    { kind: 'HEADING', text: 'Main title' },
    { kind: 'PARAGRAPH', text: 'First paragraph' },
    { kind: 'HEADING', text: 'Second title' },
    { kind: 'NOTICE', text: 'Quiet notice' },
    { kind: 'CODE', fact: { label: 'Access code', value: '4711-ABC' } },
    {
        kind: 'FACTS',
        facts: [
            { label: 'Date', value: 'Value one' },
            { label: 'Time', value: 'Value two' },
            { label: 'Place', value: 'Value three' },
        ],
    },
    { kind: 'BUTTON', label: 'Open now', url: 'https://example.org/open' },
    { kind: 'LINK', line: { label: 'Or ', value: 'follow this', suffix: '', url: 'https://example.org/link' } },
    { kind: 'LIST', ordered: true, items: ['Entry one', 'Entry two'] },
    { kind: 'DIVIDER' },
    { kind: 'SPACER', height: 24 },
    { kind: 'DYNAMIC_CONTENT', html: '<p>Inserted text</p>' },
    {
        kind: 'SIGNATURE',
        text: 'Kind regards',
        lines: [{ label: 'Phone ', value: '030 123', suffix: '', url: 'tel:030123' }],
    },
    { kind: 'FOOTNOTE', text: 'Fixed closing line' },
];
const CONTENT = [
    'Main title',
    'First paragraph',
    'Second title',
    'Quiet notice',
    'Access code',
    '4711-ABC',
    'Value one',
    'Value two',
    'Value three',
    'Open now',
    'follow this',
    'Entry one',
    'Entry two',
    'Inserted text',
    'Kind regards',
    '030 123',
    'Fixed closing line',
];
const CONTACT = {
    userId: 7,
    name: 'Contact name',
    role: 'Contact role',
    phone: '030 999',
    email: 'contact@example.org',
    hasPortrait: true,
};
const AREAS: IMailAreas = {
    contact: CONTACT,
    steps: ['Next step'],
    rating: { average: 4.6, answerCount: 11 },
    quote: 'Praise from a customer',
    awards: [{ title: 'Award title', logoId: PICTURE_ID }],
    place: {
        name: 'Place name',
        addressLines: ['Street 1'],
        routeUrl: 'https://example.org/route',
        openingHours: ['Mon 9–18'],
    },
    social: [{ label: 'Network', url: 'https://example.org/network' }],
};

const INTL = new EmailIntl('de-DE').assign({
    'contact.title': 'Label contact',
    'contact.write': 'Label write',
    'steps.title': 'Label steps',
    'reputation.title': 'Label voices',
    'reputation.rating': '{0} of 5',
    'reputation.ratingCount': 'of {0}',
    'reputation.quote': '<{0}>',
    'reputation.quoteSource': 'Label source',
    'awards.title': 'Label awards',
    'place.title': 'Label place',
    'place.route': 'Label route',
    'place.openingHours': 'Label hours',
});
const COLORS = ['#0b5d3b', '#7a1fa2', '#c2410c'];
/** Every choice of every shared property. */
const LOOKS: ReadonlyArray<readonly [name: string, changes: ReadonlyArray<Partial<EmailDesignSettings>>]> = [
    ['mainColor', COLORS.map((mainColor) => ({ mainColor }))],
    ['secondColor', COLORS.map((secondColor) => ({ secondColor }))],
    ['headingFont', idsOf(fonts).map((headingFont) => ({ headingFont }))],
    ['textFont', idsOf(fonts).map((textFont) => ({ textFont }))],
    ['corners', idsOf(cornerOptions).map((corners) => ({ corners }))],
    ['spacing', idsOf(spacingOptions).map((spacing) => ({ spacing }))],
    ['appearance', idsOf(appearanceOptions).map((appearance) => ({ appearance }))],
    ['ground', idsOf(groundOptions).map((ground) => ({ ground }))],
    ['headingColor', idsOf(headingColorOptions).map((headingColor) => ({ headingColor }))],
];

function idsOf(options: ReadonlyArray<Pick<IDesignOption, 'id'>>): ReadonlyArray<string> {
    return options.map(({ id }) => id);
}

function render(settings: Partial<EmailDesignSettings> = {}, input: Partial<IEmailRenderInput> = {}): string {
    return renderEmail({
        settings: { ...defaultEmailDesign, ...settings },
        brandColor: '#b3151d',
        senderName: 'Sender',
        hasLogo: true,
        subject: 'Subject',
        preheader: '',
        blocks: BLOCKS,
        areas: NO_MAIL_AREAS,
        intl: INTL,
        portalUrl: 'https://portal.example.org',
        ...input,
    });
}

/** Visible text of an email without its styles. */
function textOf(html: string): string {
    return html
        .replace(/^.*<\/head>/su, '')
        .replace(/<[^>]*>/gu, '\n')
        .replace(/\n+/gu, '\n');
}

function countOf(text: string, value: string): number {
    return text.split(value).length - 1;
}

/** Colors of the button in the email: its surface and its label. */
function buttonColors(html: string): { readonly fill: Color; readonly text: Color } {
    const [, cell = '', link = ''] = /<td([^>]*)><a href="https:\/\/example\.org\/open"([^>]*)>/u.exec(html) ?? [];
    return {
        fill: Color.parse(/background-color:(#[0-9a-f]{6})/u.exec(cell)?.[1] ?? ''),
        text: Color.parse(/[;"]color:(#[0-9a-f]{6})/u.exec(link)?.[1] ?? ''),
    };
}

describe('renderEmail', () => {
    describe.each(DESIGN_IDS)('design %s', (design) => {
        it.each([false, true])('shows every content element exactly once and in its order (header picture: %s)', (showImage) => {
            const text = textOf(render({ design, showImage, imageId: showImage ? PICTURE_ID : null }));
            const positions = CONTENT.map((value) => text.indexOf(value));

            expect(CONTENT.filter((value) => countOf(text, value) !== 1)).toEqual([]);
            expect(positions).toEqual([...positions].sort((first, second) => first - second));
        });

        it.each(LOOKS)('looks different with every choice of %s', (_name, changes) => {
            const bodies = changes.map((change) => render({ design, ...change }).replace(/^.*<\/head>/su, ''));

            expect(new Set(bodies).size).toBe(changes.length);
        });

        it('shows the header picture only while it is switched on', () => {
            const shown = render({ design, showImage: true, imageId: PICTURE_ID });
            const hidden = render({ design, showImage: false, imageId: PICTURE_ID });

            expect(countOf(shown, `src="cid:mail-picture-${PICTURE_ID}-`)).toBe(1);
            expect(hidden).not.toContain('cid:mail-picture-');
        });

        it('shows the header picture in the format that assistants create it in', () => {
            const html = render({ design, showImage: true, imageId: PICTURE_ID });
            const [, width, height] = new RegExp(`cid:mail-picture-${PICTURE_ID}-(\\d+)x(\\d+)`, 'u').exec(html) ?? [];

            expect(Number(height) > Number(width) ? 'portrait' : 'landscape').toBe(findDesign(design).media.email.picture);
        });

        it('shows every filled area once and leaves out empty ones', () => {
            const filled = textOf(render({ design }, { areas: AREAS }));
            const empty = textOf(render({ design }));

            for (const value of ['Contact name', 'Next step', 'Praise', 'Award title', 'Place name', 'Network']) {
                expect(countOf(filled, value), value).toBe(1);
                expect(empty).not.toContain(value);
            }
        });

        it('keeps button labels readable with every main color', () => {
            for (const mainColor of ['#ffffff', '#fff200', '#000000', '#7a8b99', '#7f7f7f']) {
                for (const appearance of ['light', 'dark']) {
                    const { fill, text } = buttonColors(render({ design, mainColor, appearance }));

                    expect(text.contrastTo(fill), `${mainColor} ${appearance}`).toBeGreaterThanOrEqual(4.5);
                }
            }
        });

        it('shows buttons and links in the chosen color', () => {
            const html = render({ design, mainColor: '#0B5D3B' }, { areas: AREAS });

            expect(buttonColors(html).fill.toString()).toBe('#0b5d3b');
            expect(html).toMatch(/<a href="https:\/\/example\.org\/route"[^>]*color:#0b5d3b/u);
        });

        it('survives an email without heading, button or signature', () => {
            const text = textOf(render({ design }, { blocks: [{ kind: 'PARAGRAPH', text: 'Only this' }] }));

            expect(countOf(text, 'Only this')).toBe(1);
        });
    });

    it('draws unknown choices with the default ones instead of failing', () => {
        const text = textOf(render({ design: 'unknown', textFont: 'unknown', corners: 'unknown' }));

        expect(CONTENT.filter((value) => countOf(text, value) !== 1)).toEqual([]);
    });

    it('never lets a text or an address of the content become markup', () => {
        const html = render(
            {},
            {
                senderName: '<b>Sender</b>',
                subject: '</title><script>1</script>',
                blocks: [
                    { kind: 'HEADING', text: '<img src=x onerror=1>' },
                    { kind: 'BUTTON', label: '"><script>2</script>', url: 'https://example.org/?a="><script>' },
                ],
            },
        );

        expect(html).not.toContain('<script');
        expect(html).not.toContain('<img src=x');
        expect(html).not.toContain('<b>Sender');
    });

    it('keeps the alignment that the cells of a table were given', () => {
        const html = '<table><tr><th>Item</th><th align="right">Price</th></tr><tr><td>Panel</td><td align="right">10</td></tr></table>';
        const cells = render({}, { blocks: [{ kind: 'DYNAMIC_CONTENT', html }] }).match(/<t[hd][^>]*>(?=Item|Price|Panel|10)/gu) ?? [];
        expect(cells.map((cell) => /text-align:(\w+)/u.exec(cell)?.[1])).toEqual(['left', 'right', undefined, 'right']);
    });

    it('keeps a document number on one line', () => {
        const html = render({}, { blocks: [{ kind: 'HEADING', text: 'Angebot AN-2027-0311: bitte prüfen' }] });

        expect(html).toContain('<span style="white-space:nowrap">AN-2027-0311</span>:');
    });

    it('lets an endless address break instead of widening the email', () => {
        const value = 'a.very.long.address.of.a.customer@example-company.org';
        const html = render({}, { blocks: [{ kind: 'FACTS', facts: [{ label: 'E-Mail', value }] }] });

        expect(html).toContain(`<span style="word-break:break-word">${value}</span>`);
    });

    it('stays below the style limit of Gmail in the largest variant of every pair of fonts', () => {
        for (const { id: headingFont } of fonts) {
            for (const { id: textFont } of fonts) {
                const html = render({ headingFont, textFont, appearance: 'system', surface: 'GRADIENT' }, { areas: AREAS });
                const styles = /<style>(.*?)<\/style>/su.exec(html)?.[1] ?? '';

                expect(Buffer.byteLength(styles), `${headingFont} ${textFont}`).toBeLessThan(GMAIL_STYLE_LIMIT);
            }
        }
    });

    it('loads every shipped font of the look once from the portal and none that every device has', () => {
        for (const headingFont of fonts) {
            for (const textFont of fonts) {
                const html = render({ headingFont: headingFont.id, textFont: textFont.id });
                const sources = [...html.matchAll(/url\(([^)]+)\)/gu)].map((match) => match[1] ?? '');
                const loaded = new Set(sources.map((source) => /^https:\/\/portal\.example\.org\/assets\/fonts\/email\/([^/]+)\/files\//u.exec(source)?.[1]));

                expect(loaded).toEqual(new Set([headingFont, textFont].filter(({ system }) => !system).map(({ id }) => id)));
                expect(new Set(sources).size).toBe(sources.length);
            }
        }
    });

    it('adapts to the device of the recipient only when that is chosen', () => {
        expect(render({ appearance: 'system' })).toContain('prefers-color-scheme:dark');
        expect(render({ appearance: 'light' })).not.toContain('prefers-color-scheme:dark');
        expect(render({ appearance: 'dark' })).not.toContain('prefers-color-scheme:dark');
    });

    it('prefers the main color of the settings over the color of the sender', () => {
        expect(buttonColors(render()).fill.toString()).toBe('#b3151d');
        expect(buttonColors(render({ mainColor: '#0B5D3B' })).fill.toString()).toBe('#0b5d3b');
    });

    it('names the sender when there is no logo or it is switched off', () => {
        expect(textOf(render({}, { hasLogo: false }))).toContain('Sender');
        expect(textOf(render({ showLogo: false }))).toContain('Sender');
        expect(textOf(render())).not.toContain('Sender');
    });
});
