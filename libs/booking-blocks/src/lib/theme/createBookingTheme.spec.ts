// #region Imports

import { defaultBookingDesign, type BookingDesignSettings } from '@flamox365/booking-model';
import { Color, cornerOptions, findDesignOption, findFont, groundOptions, headingColorOptions, spacingOptions } from '@flamox365/design-model';
import { JoyTheme, type ITheme } from '@pixel-brewery/mosaik-themes';
import { describe, expect, it } from 'vitest';
import { createBookingStyles } from './createBookingStyles.js';
import { createBookingTheme } from './createBookingTheme.js';

// #endregion

const application = JoyTheme.JOY_THEME as ITheme;
const design = (change: Partial<BookingDesignSettings> = {}): BookingDesignSettings => ({ ...defaultBookingDesign, ...change });
const theme = (change?: Partial<BookingDesignSettings>, organizationColor?: string) => createBookingTheme(application, design(change), organizationColor);
const read = (value: unknown): Color => Color.parse(String(value));

describe('createBookingTheme', () => {
    it('gives headings and texts their own font', () => {
        const { fontFamily, typography } = theme({ headingFont: 'newsreader', textFont: 'dm-sans' });

        expect(fontFamily).toBe(findFont('dm-sans').family);
        expect(typography.headline3?.fontFamily).toBe(findFont('newsreader').family);
        expect(typography.body1?.fontFamily).toBe(findFont('dm-sans').family);
    });

    it.each(groundOptions)('lays the page on the ground "$id" in light and dark', ({ id, light, dark }) => {
        const { scheme } = theme({ ground: id });

        expect(scheme.light).toMatchObject({ background: light.background, surface: light.surface, foreground: light.text });
        expect(scheme.dark).toMatchObject({ background: dark.background, surface: dark.surface, foreground: dark.text });
    });

    it.each(cornerOptions)('rounds with the radius of "$id"', ({ id, radius }) => {
        expect(theme({ corners: id }).layout.radius).toBe(`${radius}px`);
    });

    it('takes the color of the organization until the design has its own', () => {
        expect(theme({}, '#0a5c36').palette.light.primary[500]).toBe('#0a5c36');
        expect(theme({ mainColor: '#7c2d12' }, '#0a5c36').palette.light.primary[500]).toBe('#7c2d12');
        expect(theme({ secondColor: '#0a5c36' }).palette.light.secondary[500]).toBe('#0a5c36');
    });

    it.each(['#ffd400', '#f97316', '#808080', '#17324d', '#ffffff'])('keeps every text with the color %s readable', (mainColor) => {
        for (const { id } of groundOptions) {
            const { palette, scheme } = theme({ mainColor, ground: id });
            for (const mode of ['light', 'dark'] as const) {
                const { primary } = palette[mode];

                expect(read(primary[0]).contrastTo(read(primary[500]))).toBeGreaterThanOrEqual(4.5);
                expect(read(primary[600]).contrastTo(read(scheme[mode].background))).toBeGreaterThanOrEqual(4.5);
                expect(read(primary[600]).contrastTo(read(scheme[mode].surface))).toBeGreaterThanOrEqual(4.5);
            }
        }
    });
});

describe('createBookingStyles', () => {
    it.each(spacingOptions)('passes the factor of the spacing "$id"', ({ id, factor }) => {
        expect(createBookingStyles(design({ spacing: id }))['--booking-spacing']).toBe(String(factor));
    });

    it('colors headings only when the design asks for it', () => {
        const [dark, main] = headingColorOptions.map(
            ({ id }) => createBookingStyles(design({ headingColor: id, mainColor: '#0a5c36' }))['--booking-title-color'],
        );

        expect(dark).toContain(findDesignOption(groundOptions, 'neutral').light.strong);
        expect(main).toContain('#0a5c36');
    });
});
