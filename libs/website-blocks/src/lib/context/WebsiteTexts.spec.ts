// #region Imports

import { visitorTexts, type VisitorText } from '@flamox365/website-model';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { browserTexts, WebsiteTexts } from './WebsiteTexts.js';

// #endregion

const library = join(import.meta.dirname, '..');
const sources = readdirSync(library, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(?:astro|ts)$/u.test(file) && !/spec\.ts$/u.test(file))
    .map((file) => ({ file, text: readFileSync(join(library, file), 'utf8') }));
const placeholders = (text: string) => [...text.matchAll(/\{\d\}/gu)].map(([match]) => match).sort();
/** Texts between two calls of the same function can depend on a condition, so every quoted text of the call counts. */
const used = (name: string) =>
    new Set(
        sources.flatMap(({ text }) =>
            [...text.matchAll(new RegExp(`\\b${name}\\((?:[\\w.]+ \\? )?'([^']+)'(?: : '([^']+)')?`, 'gu'))].flatMap(([, ...found]) => found),
        ),
    );

describe('WebsiteTexts', () => {
    it('keeps every value of a text in all languages', () => {
        const broken = Object.entries(visitorTexts).flatMap(([text, values]) =>
            values.some((value) => !value.trim() || placeholders(value).join() !== placeholders(text).join()) ? [text] : [],
        );
        expect(broken).toEqual([]);
    });

    it('leaves no fixed text in a block untranslated', () => {
        const fixed = sources
            .filter(({ file }) => file.endsWith('.astro'))
            .flatMap(({ file, text }) => {
                const [, , ...template] = text.replaceAll(/<(script|style)[\s\S]*?<\/\1>/gu, '').split('---');
                const markup = template.join('---').replaceAll(/\/\*[\s\S]*?\*\//gu, '');
                const texts = [
                    ...markup.matchAll(/>\s*([A-ZÄÖÜ][a-zäöüß][^<>{}=]*)</gu),
                    ...markup.matchAll(/ (?:label|aria-label|placeholder|title)="([^"{\d]+)"/gu),
                ];
                return texts.map(([, found]) => `${file}: ${found?.trim()}`);
            });
        expect(fixed).toEqual([]);
    });

    it('hands every text a script needs to the browser', () => {
        expect([...used('browserText')].filter((text) => text && !browserTexts.includes(text as VisitorText))).toEqual([]);
        expect(WebsiteTexts.of('de').browserTexts).toBeUndefined();
        expect(JSON.parse(WebsiteTexts.of('it').browserTexts ?? '{}')).toMatchObject({ Merken: 'Salva' });
    });

    it('writes texts, amounts and days in the language of the website', () => {
        const texts = WebsiteTexts.of('en');
        expect(texts.t('Frage {0} von {1}', 2, 4)).toBe('Question 2 of 4');
        expect(texts.formatPrice(3290)).toBe('€3,290');
        expect(texts.formatDay('2026-12-24')).toBe('December 24, 2026');
        expect(texts.formatRange({ from: 5, to: 7, unit: 'kW' })).toBe('Over 5 to 7 kW');
        expect(WebsiteTexts.of('de').formatRange({ to: 5, unit: 'kW' })).toBe('Bis 5 kW');
    });

    it('uses the own words of a website, also in the browser', () => {
        const texts = WebsiteTexts.of('de', {
            'Berät dich hier': 'Berät Sie hier',
            '{0} Artikel': '{0} Modelle',
            Merken: ' ',
            'Prüfe deine Eingabe.': 'Prüfen Sie Ihre Eingabe.',
        });
        expect([texts.t('Berät dich hier'), texts.t('{0} Artikel', 4), texts.t('Merken')]).toEqual(['Berät Sie hier', '4 Modelle', 'Merken']);
        expect(JSON.parse(texts.browserTexts ?? '{}')).toEqual({ 'Prüfe deine Eingabe.': 'Prüfen Sie Ihre Eingabe.' });
        expect(WebsiteTexts.of('de').t('Berät dich hier')).toBe('Berät dich hier');
    });

    it('falls back to German for a language it does not know', () => {
        expect(WebsiteTexts.of('fr').language).toBe('de');
        expect(WebsiteTexts.of(undefined).t('Merkliste')).toBe('Merkliste');
    });
});
