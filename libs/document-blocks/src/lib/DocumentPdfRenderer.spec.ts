// #region Imports

import { designs, shippedFonts, spacingOptions } from '@flamox365/design-model';
import {
    type CurrentSealedDocumentDesign,
    defaultDocumentDesign,
    type DocumentDesignSettings,
    documentSurfaces,
    type IDocumentContent,
} from '@flamox365/document-model';
import { PDFDocument } from 'pdf-lib';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { currentLayoutVersion } from './designs/currentLayoutVersion.js';
import { DocumentPdfRenderer } from './DocumentPdfRenderer.js';
import { DocumentCanvas } from './engine/DocumentCanvas.js';
import { UnprintableCharacterError } from './engine/UnprintableCharacterError.js';
import { collidingTexts } from './testing/collidingTexts.js';
import { germanLabels } from './testing/germanLabels.js';
import { readIssuedFixture } from './testing/readIssuedFixture.js';
import { recordPrintedTexts } from './testing/recordPrintedTexts.js';

// #endregion

const pageWidth = 794;
const pageHeight = 1123;
const { contents, designs: issued, picture } = readIssuedFixture();
const { OFFER, INVOICE, LONG_OFFER, PARTIES } = contents as Record<'OFFER' | 'INVOICE' | 'LONG_OFFER' | 'PARTIES', IDocumentContent>;
const { areas, brandColor, logo, productImages } = issued['full']!;
const renderer = new DocumentPdfRenderer();
const image = { showImage: true, imageId: '11111111-1111-4111-8111-111111111111' } as const;
const everything = {
    ...image,
    showCover: true,
    showProductImages: true,
    showContact: true,
    showSteps: true,
    showRating: true,
    showQuote: true,
    showAwards: true,
    showPlace: true,
} as const;

/** Letters without white space and case, because fitted lines may break anywhere. */
const letters = (value: string): string => value.replace(/\s/gu, '').toLowerCase();

function sealed(settings: Partial<DocumentDesignSettings> = {}): CurrentSealedDocumentDesign {
    const complete = { ...defaultDocumentDesign, ...settings };
    return {
        schemaVersion: 2,
        designVersion: 1,
        layoutVersion: currentLayoutVersion(complete.design),
        settings: complete,
        brandColor,
        logo,
        lightLogo: null,
        areas,
        productImages,
    };
}

describe('DocumentPdfRenderer', () => {
    const texts = recordPrintedTexts();
    afterEach(() => {
        texts.length = 0;
    });

    const expectCleanPages = (): void => {
        const outside = texts.filter(({ x, width, baseline }) => x < 0 || x + width > pageWidth || baseline < 0 || baseline > pageHeight - 10);
        expect(collidingTexts(texts)).toEqual([]);
        expect(outside).toEqual([]);
    };

    describe.each(designs.map(({ id }) => id))('design %s', (design) => {
        it('prints an offer with a cover and every area on clean pages', async () => {
            const pdf = await renderer.render(OFFER, sealed({ ...everything, design }), germanLabels, picture);

            const document = await PDFDocument.load(pdf);
            const printed = letters(texts.map(({ text }) => text).join(''));
            expect(document.getTitle()).toBe(OFFER.documentTitle);
            expect(document.getAuthor()).toBe(OFFER.author);
            // The cover is not counted.
            expect(document.getPageCount()).toBe(Math.max(...texts.map(({ page }) => page)) + 1);
            const expected = [
                ...OFFER.parts.flatMap((part) => (part.type === 'POSITIONS' ? part.rows.map(({ title }) => title) : [])),
                ...OFFER.facts.map(({ value }) => value),
                ...OFFER.steps,
                OFFER.total!.value,
                OFFER.contact!.email!,
                areas.quote!,
                areas.place!.name,
                ...areas.awards.map(({ title }) => title),
            ];
            expect(expected.filter((text) => !printed.includes(letters(text)))).toEqual([]);
            expectCleanPages();
        });

        it('repeats the complete footer on every page of a long document', async () => {
            await renderer.render(LONG_OFFER, sealed({ ...everything, design, showCover: false }), germanLabels, picture);

            const pages = [...new Set(texts.map(({ page }) => page))];
            expect(pages.length).toBeGreaterThan(2);
            const lines = LONG_OFFER.footer.flatMap(({ paragraphs }) => paragraphs);
            for (const page of pages) {
                const own = texts.filter((entry) => entry.page === page).map(({ text }) => text);
                const printed = letters(own.join(''));
                expect(lines.filter((line) => !printed.includes(letters(line)))).toEqual([]);
            }
            const printed = letters(texts.map(({ text }) => text).join(''));
            const titles = LONG_OFFER.parts.flatMap((part) => (part.type === 'POSITIONS' ? part.rows.map(({ title }) => title) : []));
            expect(titles.filter((title) => !printed.includes(letters(title)))).toEqual([]);
            expectCleanPages();
        });

        it('keeps very long parties and a tall footer apart', async () => {
            await renderer.render(PARTIES, sealed({ design }), germanLabels);

            expectCleanPages();
        });

        it.each(Object.keys(contents))('prints %s without a picture on clean pages', async (kind) => {
            await renderer.render(contents[kind]!, sealed({ design }), germanLabels);

            expect(texts.length).toBeGreaterThan(0);
            expectCleanPages();
        });

        it.each(documentSurfaces)('stays clean with the surface %s', async (surface) => {
            await renderer.render(OFFER, sealed({ ...everything, design, surface }), germanLabels, picture);

            expectCleanPages();
        });

        const base = { ...everything, design, headingFont: 'manrope', textFont: 'manrope', corners: 'soft', spacing: 'normal', ground: 'neutral' } as const;
        const changes: Partial<DocumentDesignSettings>[] = [
            { mainColor: '#2F6690' },
            { secondColor: '#2F6690' },
            { headingFont: 'newsreader' },
            { textFont: 'newsreader' },
            { corners: 'square' },
            { corners: 'round' },
            { spacing: 'tight' },
            { spacing: 'wide' },
            { ground: 'warm' },
            { ground: 'cool' },
            { headingColor: 'main' },
            { surface: 'PRINT' },
        ];

        it.each(changes)('follows the choice %o', async (change) => {
            const plain = await renderer.render(OFFER, sealed(base), germanLabels, picture);

            const changed = await renderer.render(OFFER, sealed({ ...base, ...change }), germanLabels, picture);

            expect(changed.equals(plain)).toBe(false);
        });

        it('fills the cover with a gradient where there is no picture', async () => {
            const plain = await renderer.render(OFFER, sealed(base), germanLabels);

            const gradient = await renderer.render(OFFER, sealed({ ...base, surface: 'GRADIENT' }), germanLabels);

            expect(gradient.equals(plain)).toBe(false);
        });

        it('keeps the address in the window of the envelope and the legal details at the foot with every spacing', async () => {
            const fixed = [OFFER.returnAddress, ...OFFER.recipient, ...OFFER.footer.flatMap(({ paragraphs }) => paragraphs)];
            const placesOf = async (spacing: string): Promise<readonly (readonly [string, number, number])[]> => {
                texts.length = 0;
                await renderer.render(OFFER, sealed({ ...base, spacing, showCover: false }), germanLabels, picture);
                const first = texts.filter(({ page, text }) => page === 1 && fixed.some((line) => line.includes(text)));
                return first.filter(({ baseline }) => baseline < 330 || baseline > 1000).map(({ text, x, baseline }) => [text, x, baseline]);
            };

            const places: Awaited<ReturnType<typeof placesOf>>[] = [];
            for (const { id } of spacingOptions) {
                places.push(await placesOf(id));
            }

            expect(places[0]!.length).toBeGreaterThan(OFFER.recipient.length);
            for (const place of places) {
                expect(place).toEqual(places[0]);
            }
            const address = places[0]!.filter(([text]) => OFFER.recipient.includes(text));
            // 45 mm to 90 mm from the top and at most 105 mm from the left.
            expect(address.filter(([, x, baseline]) => x < 76 || x > 397 || baseline < 170 || baseline > 340)).toEqual([]);
        });

        it('never breaks the total or a heading of an invoice inside a word', async () => {
            await renderer.render(INVOICE, sealed({ design }), germanLabels);

            const printed = texts.flatMap(({ text }) => text.split(' '));
            const headings = INVOICE.parts.flatMap((part) => (part.type === 'SECTIONS' ? part.sections.map(({ heading }) => heading ?? '') : []));
            const words = [INVOICE.total!.label, ...headings].flatMap((text) => text.split(' '));
            expect(words.length).toBeGreaterThan(2);
            expect(printed.filter((part, index) => words.includes(part + printed[index + 1]))).toEqual([]);
        });

        it('shows a picture on an invoice only on request', async () => {
            const cover = vi.spyOn(DocumentCanvas.prototype, 'cover');

            // Pictures of products are drawn as well, so there are none.
            await renderer.render(INVOICE, { ...sealed({ ...image, design }), productImages: [] }, germanLabels, picture);
            expect(cover).not.toHaveBeenCalled();
            await renderer.render(INVOICE, { ...sealed({ ...image, design, imageOnInvoices: true }), productImages: [] }, germanLabels, picture);

            expect(cover).toHaveBeenCalled();
            cover.mockRestore();
        });
    });

    it.each(shippedFonts.map(({ id }) => id))('prints German and Ukrainian names with the font %s', async (font) => {
        const name = 'Камін Ґанок Їжачок ÄÖÜß';

        await renderer.render(titled(name), sealed({ headingFont: font, textFont: font }), germanLabels);

        // Once as the title in the font of the headings and once as a position in the font of the texts.
        expect(texts.filter(({ text }) => text === name).length).toBeGreaterThan(1);
    });

    it('refuses a character no font contains only for a text that must be printed exactly', async () => {
        const content = titled('Ofen \u{1F525}');

        await expect(renderer.render(content, sealed(), germanLabels)).resolves.toBeInstanceOf(Buffer);
        await expect(renderer.render({ ...content, isExact: true }, sealed(), germanLabels)).rejects.toBeInstanceOf(UnprintableCharacterError);
    });

    it('embeds a small JPEG that shares its memory with other files', async () => {
        const pooled = Buffer.concat([Buffer.from('other file'), picture]).subarray(10);
        const design = sealed(everything);
        const portrait = { mediaType: 'image/jpeg', data: picture.toString('base64') } as const;

        const pdf = renderer.render(OFFER, { ...design, areas: { ...areas, portrait } }, germanLabels, pooled);

        await expect(pdf).resolves.toBeInstanceOf(Buffer);
    });

    it('creates the same file again from the same sealed document', async () => {
        const first = await renderer.render(OFFER, sealed(everything), germanLabels, picture);

        const second = await renderer.render(OFFER, sealed(everything), germanLabels, picture);

        expect(second.equals(first)).toBe(true);
    });

    it('refuses a sealed design it does not know instead of drawing another one', async () => {
        const design = sealed();

        for (const unknown of [sealedWith({ design: 'unknown' }), sealedWith({ headingFont: 'unknown' }), sealedWith({ textFont: 'unknown' })]) {
            await expect(renderer.render(OFFER, unknown, germanLabels)).rejects.toThrow(RangeError);
        }
        await expect(renderer.render(OFFER, { ...design, layoutVersion: design.layoutVersion + 1 }, germanLabels)).rejects.toThrow(RangeError);
    });
});

function sealedWith(settings: Partial<DocumentDesignSettings>): CurrentSealedDocumentDesign {
    const design = sealed();
    return { ...design, settings: { ...design.settings, ...settings } };
}

/** The offer with the same words as its title and as the title of its positions. */
function titled(title: string): IDocumentContent {
    return {
        ...OFFER,
        title,
        parts: OFFER.parts.map((part) => (part.type === 'POSITIONS' ? { ...part, rows: part.rows.map((row) => ({ ...row, title })) } : part)),
    };
}
