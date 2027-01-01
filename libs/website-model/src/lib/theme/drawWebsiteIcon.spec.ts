// #region Imports

import { describe, expect, it } from 'vitest';
import { drawWebsiteIcon } from './drawWebsiteIcon.js';
import { iconLetters } from './iconLetters.js';
import type { IWebsiteSettings } from './IWebsiteSettings.js';

// #endregion

const settings = { mainColor: '#355641', secondColor: '#c7864b', ground: 'neutral' } as unknown as IWebsiteSettings;

describe('drawWebsiteIcon', () => {
    it.each([
        ['Sample Stoves', 'S'],
        ['„öfen & mehr“', 'Ö'],
        ['Élan', 'E'],
        ['1a Stoves', '1'],
    ])('shows the first letter of %s', (name, letter) => {
        expect(drawWebsiteIcon(settings, { name })).toContain(`d="${iconLetters[letter]}"`);
    });

    it.each(['', '---', '火'])('leaves the tile empty for the name "%s"', (name) => {
        const drawing = drawWebsiteIcon(settings, { name });
        expect(drawing).toContain('fill="#355641"');
        expect(drawing).not.toContain('<path');
    });
});
