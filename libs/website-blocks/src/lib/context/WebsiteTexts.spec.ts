// #region Imports

import { WebsiteIntl } from '@flamox365/website-model';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { browserLabels } from './browserLabels.js';
import { WebsiteTexts } from './WebsiteTexts.js';

// #endregion

const library = join(import.meta.dirname, '..');
const blocks = readdirSync(library, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.astro'))
    .map((file) => ({ file, text: readFileSync(join(library, file), 'utf8') }));

describe('WebsiteTexts', () => {
    it('leaves no fixed text in a block', () => {
        const fixed = blocks.flatMap(({ file, text }) => {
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

    it('hands the labels of the scripts to the browser without leaving the script element', () => {
        const intl = new WebsiteIntl().assign({ 'wishlist.save': '</script>' });
        const labels = browserLabels(intl);
        expect(labels).not.toContain('<');
        expect(JSON.parse(labels)).toMatchObject({ 'wishlist.save': '</script>', 'form.required': intl.form.required });
    });

    it('writes amounts, days and ranges in the language of the website', () => {
        const texts = new WebsiteTexts(new WebsiteIntl());
        expect(texts.formatPrice(3290)).toBe('€3,290');
        expect(texts.formatDay('2026-12-24')).toBe('December 24, 2026');
        expect(texts.formatRange({ from: 5, to: 7, unit: 'kW' })).toBe('Over 5 to 7 kW');
        const german = new WebsiteTexts(new WebsiteIntl('de').assign({ 'range.upTo': 'bis {0}' }));
        expect([german.formatPrice(3290.5), german.formatRange({ to: 5.5, unit: 'kW' })]).toEqual(['3.290,50\u00a0€', 'Bis 5,5 kW']);
    });
});
