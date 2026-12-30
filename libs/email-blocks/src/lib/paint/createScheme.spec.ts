// #region Imports

import { Color, createDesignColors, defaultDesignLook, designs, groundOptions } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { EMAIL_LAYOUTS } from '../layouts/emailLayouts.js';
import { createScheme } from './createScheme.js';

// #endregion

const COLORS = ['#ffffff', '#000000', '#ffe94a', '#7f7f7f', '#1d3fff', '#b3151d'];
const READABLE = 4.5;

function contrast(first: string, second: string): number {
    return Color.parse(first).contrastTo(Color.parse(second));
}

describe('createScheme', () => {
    describe.each(designs.map(({ id }) => id))('design %s', (id) => {
        it.each(['light', 'dark'] as const)('keeps every text readable on every surface with every choice of colors (%s)', (scheme) => {
            for (const { id: ground } of groundOptions) {
                for (const mainColor of COLORS) {
                    for (const secondColor of COLORS) {
                        const colors = createDesignColors({ ...defaultDesignLook, ground, mainColor, secondColor, headingColor: 'main' }, scheme);
                        const { palette, brandGradient } = createScheme(EMAIL_LAYOUTS[id].surfaces, colors, true);
                        const gradient = [...(brandGradient ?? '').matchAll(/#[0-9a-f]{6}/gu)].map(([color]) => color);
                        const choice = `${ground} ${mainColor} ${secondColor}`;

                        for (const surface of [palette.ground, palette.card, palette.panel, palette.tint]) {
                            for (const text of [palette.text, palette.strong, palette.title, palette.mute, palette.link, palette.accent]) {
                                expect(contrast(text, surface), `${choice}: ${text} on ${surface}`).toBeGreaterThanOrEqual(READABLE);
                            }
                        }
                        for (const surface of [palette.brand, ...gradient]) {
                            expect(contrast(palette.onBrand, surface), `${choice}: ${surface}`).toBeGreaterThanOrEqual(READABLE);
                        }
                    }
                }
            }
        });
    });
});
