// #region Imports

import { defaultDesign } from '@flamox365/design-model';
import { defaultEmailDesign } from '@flamox365/email-model';
import { describe, expect, it } from 'vitest';
import { createContext } from '../createContext.js';
import { EMAIL_LAYOUTS } from '../layouts/emailLayouts.js';
import { heading } from './emailText.js';

// #endregion

const CONTEXT = createContext(EMAIL_LAYOUTS[defaultDesign.id], defaultEmailDesign, null);

function sizeOf(text: string, columnWidth: number): number {
    const html = heading(CONTEXT, text, { sizes: [56, 44, 34], lineHeight: 1.1, tone: 'title', columnWidth });
    return Number(/font-size:(\d+)px/u.exec(html)?.[1]);
}

describe('heading', () => {
    it('gets smaller the longer the subject is', () => {
        const sizes = [
            'Neuer Termin',
            'Dein Termin am Freitag wurde verschoben',
            'Dein Termin am Freitag wurde auf den kommenden Montag um neun Uhr verschoben',
        ].map((text) => sizeOf(text, 640));

        expect(sizes).toEqual([...new Set(sizes)].sort((first, second) => second - first));
    });

    it('fits its longest word into a narrow column', () => {
        const word = 'Auftragsbestätigung';

        // An average bold letter is at least half as wide as the font is high.
        expect(sizeOf(word, 252) * word.length * 0.5).toBeLessThanOrEqual(252);
        expect(sizeOf(word, 252)).toBeLessThan(sizeOf(word, 640));
    });

    it('stays readable with a word that fits nowhere', () => {
        expect(sizeOf('Donaudampfschifffahrtsgesellschaftskapitän', 252)).toBeGreaterThanOrEqual(20);
    });
});
