import { describe, expect, it } from 'vitest';
import { isLongTitle } from './isLongTitle.js';

describe('isLongTitle', () => {
    it('keeps the full size for an ordinary headline and its accent', () => {
        expect(isLongTitle('Kaminöfen für dein Zuhause', 'seit drei Generationen')).toBe(false);
        expect(isLongTitle('Öfen', undefined)).toBe(false);
    });

    it('counts the headline and its accent together', () => {
        expect(isLongTitle('Kaminöfen, Pelletöfen und Gaskamine', 'aus einer Hand für Altbau und Neubau')).toBe(true);
    });

    it('notices a single word that needs a line of its own', () => {
        expect(isLongTitle('Verbrennungsluftversorgungseinrichtung')).toBe(true);
    });
});
