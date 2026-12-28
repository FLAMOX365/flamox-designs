// #region Imports

import { defaultWebsiteSettings, type IWebsiteSettings } from '@flamox365/website-model';
import type { ITheme } from '@pixel-brewery/mosaik-themes';
import { describe, expect, it } from 'vitest';
import resolveTheme from './theme.js';

// #endregion

const resolve = (settings?: Partial<IWebsiteSettings>) =>
    resolveTheme({ locals: settings ? { websiteSettings: { ...defaultWebsiteSettings, ...settings } } : {} } as never) as ITheme;

describe('resolveTheme', () => {
    it('follows color, font and corners of the website', () => {
        const theme = resolve({ mainColor: '#0a5c36', textFont: 'manrope', corners: 'square' });
        expect(theme.fontFamily).toContain('Manrope');
        expect(theme.layout.radius).toBe('0px');
        expect(theme.palette.light.primary).not.toEqual(resolve().palette.light.primary);
    });

    it('keeps the name of the theme that the elements know', () => {
        expect(resolve().name).toBe('joy');
    });

    it('does not mix the looks of two requests', () => {
        const before = structuredClone(resolve().palette);
        resolve({ mainColor: '#0a5c36' });
        expect(resolve().palette).toEqual(before);
    });
});
