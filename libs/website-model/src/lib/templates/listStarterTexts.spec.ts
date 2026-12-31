// #region Imports

import { describe, expect, it } from 'vitest';
import { listStarterTexts } from './listStarterTexts.js';
import { websiteTemplates } from './websiteTemplates.js';

// #endregion

describe('listStarterTexts', () => {
    it('names every text a template starts with, so a new website speaks one language', () => {
        const texts = Object.fromEntries(listStarterTexts().map((text) => [text, text.startsWith('/') ? `/x-${text.slice(1)}` : `x ${text}`]));
        for (const template of websiteTemplates) {
            const { globals, pages } = template.create({ companyName: 'Ofenhaus Müller', texts });
            for (const { id, name, slug, description } of pages) {
                expect([name, description]).toEqual([expect.stringMatching(/^x /u), expect.stringMatching(/^x /u)]);
                expect(id === 'home' || slug.startsWith('x-')).toBe(true);
            }
            const sentences = [...Object.values(globals), ...pages.flatMap(({ blocks }) => blocks)]
                .flatMap(({ properties }) => JSON.stringify(properties).match(/"[^"]*[A-Za-z] [a-z][^"]*"/gu) ?? [])
                .filter((text) => !text.startsWith('"x '));
            expect(sentences).toEqual([]);
        }
    });

    it('keeps a text without a translation in English', () => {
        const [home, products] = websiteTemplates[0]?.create({ companyName: '', texts: { Stoves: 'Öfen' } }).pages ?? [];
        expect([home?.name, products?.name, products?.slug]).toEqual(['Home', 'Öfen', 'stoves']);
    });
});
