// #region Imports

import { describe, expect, it } from 'vitest';
import { withoutPrices } from './withoutPrices.js';

// #endregion

const sentence = 'Der Ofen speichert die Wärme über viele Stunden.';

describe('withoutPrices', () => {
    it.each(['1.250,00 €', '1 250 €', '450,- €', '450,– Euro', '€ 99', 'EUR 99,90', '99 EUR', '120 Euro', '450,-'])(
        'leaves out the sentence with %s',
        (price) => {
            expect(withoutPrices(`${sentence} Der Aufpreis beträgt ${price} je Ofen. ${sentence}`)).toBe(`${sentence} ${sentence}`);
        },
    );

    it.each(['Leistung 2,5 – 7 kW, Höhe 120 cm, 82 % Wirkungsgrad.', 'Entwickelt in Europa, geprüft nach EN 13240.\n\nGewicht: 450 kg'])(
        'keeps the text "%s" as it is',
        (text) => {
            expect(withoutPrices(text)).toBe(text);
        },
    );

    it('keeps the sentence around a price in brackets', () => {
        expect(withoutPrices('Auf Wunsch mit Speicher (Aufpreis 300 €) und Glastür (rechts).')).toBe('Auf Wunsch mit Speicher und Glastür (rechts).');
    });

    it('does not leave the beginning of a sentence behind an abbreviation', () => {
        expect(withoutPrices(`${sentence} Montage ca. 300 €. ${sentence}`)).toBe(`${sentence} ${sentence}`);
        expect(withoutPrices(`${sentence} Lieferung zzgl. 300 € Montage. ${sentence}`)).toBe(`${sentence} ${sentence}`);
    });

    it('leaves out a list of prices together with its heading', () => {
        const text = (...blocks: readonly string[]) => blocks.join('\n\n');
        expect(withoutPrices(text(sentence, 'Aufpreise:\n- Speicher: 300 €\n- Glastür: 120 €', sentence))).toBe(text(sentence, sentence));
        expect(withoutPrices(text(sentence, 'Aufpreise', '- Speicher: 300 €\n- Glastür: 120 €', sentence))).toBe(text(sentence, sentence));
        expect(withoutPrices(text('Zubehör:\n- Speicher: 300 €\n- Handschuh'))).toBe('Zubehör:\n- Handschuh');
    });
});
