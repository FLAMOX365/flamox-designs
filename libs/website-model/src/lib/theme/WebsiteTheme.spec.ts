// #region Imports

import { Color } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { defaultWebsiteSettings } from './IWebsiteSettings.js';
import { WebsiteTheme } from './WebsiteTheme.js';

// #endregion

const steps = ['00', '33', '66', '99', 'cc', 'ff'];
const colors = steps.flatMap((red) => steps.flatMap((green) => steps.map((blue) => `#${red}${green}${blue}`)));
const contrast = (left: string, right: string) => Color.parse(left).contrastTo(Color.parse(right));
const pair = (value: string | undefined) => /^light-dark\((#[0-9a-f]{6}),(#[0-9a-f]{6})\)$/u.exec(value ?? '')?.slice(1) ?? [];

describe('WebsiteTheme', () => {
    it.each(['neutral', 'warm', 'cool'] as const)('keeps every text readable on the ground "%s"', (ground) => {
        const surfaces = { neutral: ['#f4f2ef', '#313131'], warm: ['#e9dac4', '#2f2924'], cool: ['#dde4ec', '#313131'] }[ground];
        const unreadable = colors.filter((mainColor) => {
            const { variables } = new WebsiteTheme({ ...defaultWebsiteSettings, ground, mainColor });
            const [light, dark] = pair(variables['main-text']);
            return (
                contrast(variables['main'] ?? '', variables['on-main'] ?? '') < 4.5 ||
                contrast(light ?? '', surfaces[0] ?? '') < 4.5 ||
                contrast(dark ?? '', surfaces[1] ?? '') < 4.5
            );
        });
        expect(unreadable).toEqual([]);
    });

    it('keeps a color that is already readable', () => {
        expect(new WebsiteTheme({ ...defaultWebsiteSettings, mainColor: '#bf1818' }).variables['main']).toBe('#bf1818');
    });

    it('refuses text that could leave the style sheet', () => {
        expect(() => new WebsiteTheme({ ...defaultWebsiteSettings, mainColor: '#fff}body{' }).styleSheet).toThrow(RangeError);
    });

    it('loads every web font once', () => {
        expect(new WebsiteTheme({ ...defaultWebsiteSettings, headingFont: 'inter', textFont: 'inter' }).webFonts).toEqual(['inter']);
    });

    it('follows the device when the website asks for it', () => {
        expect(new WebsiteTheme({ ...defaultWebsiteSettings, appearance: 'system' }).styleSheet).toContain('color-scheme:light dark;');
        expect(new WebsiteTheme({ ...defaultWebsiteSettings, appearance: 'dark' }).styleSheet).toContain('color-scheme:dark;');
    });
});
