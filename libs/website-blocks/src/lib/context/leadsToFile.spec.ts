// #region Imports

import { describe, expect, it } from 'vitest';
import { leadsToFile } from './leadsToFile.js';

// #endregion

describe('leadsToFile', () => {
    it.each(['https://files.example.com/manuals/0047.pdf', 'https://files.example.com/0047.PDF?version=2', '/unterlagen/massblatt.zip#seite-2'])(
        'knows the file %s',
        (address) => {
            expect(leadsToFile(address)).toBe(true);
        },
    );

    it.each([
        'https://www.example.com',
        'https://www.example.com/oefen/modell-2.0/',
        'https://www.example.com/service.html',
        'https://www.example.com/oefen?datei=0047.pdf',
    ])('knows the page %s', (address) => {
        expect(leadsToFile(address)).toBe(false);
    });
});
