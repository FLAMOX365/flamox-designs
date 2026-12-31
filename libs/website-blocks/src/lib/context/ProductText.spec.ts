// #region Imports

import { describe, expect, it } from 'vitest';
import { ProductText } from './ProductText.js';

// #endregion

const sentence = 'Der Ofen verbindet eine ruhige Gestaltung mit einer großen Scheibe vor dem Feuer.';
const text = (...blocks: readonly string[]) => new ProductText(blocks.join('\n\n'), 'de');

describe('ProductText', () => {
    it('shows a short description completely above the price', () => {
        const { introduction, parts, isLong } = text(sentence, 'Mit Speicher.');
        expect([introduction, parts, isLong]).toEqual([`${sentence}\n\nMit Speicher.`, [], false]);
    });

    it('introduces a long description with whole sentences and keeps everything else', () => {
        const { introduction, parts } = text(Array(8).fill(sentence).join(' '));
        expect(introduction).toBe(Array(4).fill(sentence).join(' '));
        expect(parts).toEqual([{ kind: 'paragraph', lines: [Array(4).fill(sentence).join(' ')] }]);
    });

    it('does not take an abbreviation for the end of a sentence', () => {
        const start = `Der Ofen passt z. B. in kleine Räume, ${'in denen wenig Platz ist und '.repeat(11)}er heizt leise.`;
        expect(text(`${start} ${sentence} ${sentence}`).introduction).toBe(start);
    });

    it('finds headings and lists', () => {
        const { parts } = text(
            Array(3).fill(sentence).join(' '),
            'Das zeichnet ihn aus\n- Große Scheibe\n- Leiser Betrieb',
            'Lieferumfang:\nOfen\nHandschuh',
            sentence.repeat(4),
        );
        expect(parts.slice(0, 4)).toEqual([
            { kind: 'heading', text: 'Das zeichnet ihn aus' },
            { kind: 'list', items: ['Große Scheibe', 'Leiser Betrieb'] },
            { kind: 'paragraph', lines: ['Lieferumfang:'] },
            { kind: 'list', items: ['Ofen', 'Handschuh'] },
        ]);
    });

    it('is long only when its parts need much room', () => {
        expect(text(Array(10).fill(sentence).join(' ')).isLong).toBe(false);
        expect(text(...Array<string>(30).fill(sentence)).isLong).toBe(true);
    });
});
