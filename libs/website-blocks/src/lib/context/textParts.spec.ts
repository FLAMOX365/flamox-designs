// #region Imports

import { describe, expect, it } from 'vitest';
import { readTextParts } from './textParts.js';

// #endregion

describe('readTextParts', () => {
    it('reads a short line above another block as a heading', () => {
        expect(readTextParts('Die Breite ausprobieren\n\nMarkiere die Ofenbreite an der Wand.')).toEqual([
            { kind: 'heading', text: 'Die Breite ausprobieren' },
            { kind: 'paragraph', lines: ['Markiere die Ofenbreite an der Wand.'] },
        ]);
    });

    it('keeps sentences, values and the last line as paragraphs', () => {
        const kinds = readTextParts('Wir beraten dich.\n\nHöhe: 120 cm\n\nBis bald').map(({ kind }) => kind);
        expect(kinds).toEqual(['paragraph', 'paragraph', 'paragraph']);
    });

    it('separates a list from the lines around it', () => {
        expect(readTextParts('Bring mit:\r\n- Fotos\r\n• Maße\r\nWir freuen uns.')).toEqual([
            { kind: 'paragraph', lines: ['Bring mit:'] },
            { kind: 'list', items: ['Fotos', 'Maße'] },
            { kind: 'paragraph', lines: ['Wir freuen uns.'] },
        ]);
    });
});
