// #region Imports

import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { Color } from '../colors/Color.js';
import { appearanceOptions } from './appearanceOptions.js';
import { cornerOptions } from './cornerOptions.js';
import { createDesignColors } from './createDesignColors.js';
import { defaultDesignLook } from './defaultDesignLook.js';
import { designLookShape } from './designLookShape.js';
import { groundOptions } from './groundOptions.js';
import { headingColorOptions } from './headingColorOptions.js';
import { spacingOptions } from './spacingOptions.js';

// #endregion

const schema = z.strictObject(designLookShape);
const contrast = (left: string, right: string) => Color.parse(left).contrastTo(Color.parse(right));
const steps = ['00', '55', 'aa', 'ff'];
const colors = steps.flatMap((red) => steps.flatMap((green) => steps.map((blue) => `#${red}${green}${blue}`)));

describe('design look', () => {
    it('accepts every choice of the directory and nothing else', () => {
        const choices = {
            corners: cornerOptions,
            spacing: spacingOptions,
            appearance: appearanceOptions,
            ground: groundOptions,
            headingColor: headingColorOptions,
        };

        for (const [property, options] of Object.entries(choices)) {
            for (const { id } of options) expect(schema.safeParse({ ...defaultDesignLook, [property]: id }).success).toBe(true);
            expect(schema.safeParse({ ...defaultDesignLook, [property]: 'unknown' }).success).toBe(false);
        }
    });

    it.each(groundOptions.flatMap(({ id }) => (['light', 'dark'] as const).map((scheme) => [id, scheme] as const)))(
        'keeps every text readable on the ground %s in %s',
        (ground, scheme) => {
            const unreadable = colors.filter((mainColor) => {
                const look = createDesignColors({ ...defaultDesignLook, ground, mainColor, headingColor: 'main' }, scheme);
                const surfaces = [look.background, look.surface, look.sunken, look.deep];
                return (
                    contrast(look.main, look.onMain) < 4.5 ||
                    surfaces.some((surface) => [look.text, look.strong, look.muted, look.mainText, look.title].some((text) => contrast(text, surface) < 4.5))
                );
            });

            expect(unreadable).toEqual([]);
        },
    );

    it.each(['light', 'dark'] as const)('keeps a button visible on every %s ground, whatever the color', (scheme) => {
        const hidden = groundOptions.flatMap(({ id: ground, [scheme]: colors }) =>
            ['#ffffff', '#fff4c2', '#17324d', '#313131', '#000000'].filter((mainColor) => {
                const { main } = createDesignColors({ ...defaultDesignLook, ground, mainColor }, scheme);
                return [colors.background, colors.surface, colors.contrast].some((color) => Color.parse(main).contrastTo(Color.parse(color)) < 1.35);
            }),
        );

        expect(hidden).toEqual([]);
    });

    it('refuses text that could leave a style sheet', () => {
        expect(() => createDesignColors({ ...defaultDesignLook, mainColor: '#fff}body{' }, 'light')).toThrow(RangeError);
    });

    it('falls back from the look to the organization and from the second to the main color', () => {
        const own = createDesignColors({ ...defaultDesignLook, mainColor: '#004488' }, 'light', '#bf1818');
        const organization = createDesignColors(defaultDesignLook, 'light', '#bf1818');

        expect(own.main).toBe('#004488');
        expect(organization.main).toBe('#bf1818');
        expect(organization.second).toBe('#bf1818');
    });
});
