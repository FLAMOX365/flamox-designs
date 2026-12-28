// #region Imports

import { z } from 'zod';
import { designs, type DesignId } from './designs.js';
import { fonts, type FontId } from './fonts.js';

// #endregion

const oneOf = <TValue extends string>(entries: readonly { readonly id: TValue }[]) => z.enum(entries.map((entry) => entry.id) as [TValue, ...TValue[]]);
const color = z.string().regex(/^#[0-9a-f]{6}$/iu);

/**
 * Validates the look of a website.
 *
 * @public
 */
export const websiteSettingsSchema = z.object({
    design: oneOf(designs),
    mainColor: color,
    secondColor: color,
    headingFont: oneOf(fonts),
    textFont: oneOf(fonts),
    corners: z.enum(['square', 'soft', 'round']),
    spacing: z.enum(['tight', 'normal', 'wide']),
    appearance: z.enum(['system', 'light', 'dark']),
    ground: z.enum(['neutral', 'warm', 'cool']),
    headingColor: z.enum(['dark', 'main']),
    prices: z.boolean(),
}) as unknown as z.ZodType<IWebsiteSettings>;

/**
 * The look of a website. It applies to every page.
 *
 * @public
 */
export interface IWebsiteSettings {
    readonly design: DesignId;
    readonly mainColor: string;
    readonly secondColor: string;
    readonly headingFont: FontId;
    readonly textFont: FontId;
    readonly corners: 'square' | 'soft' | 'round';
    readonly spacing: 'tight' | 'normal' | 'wide';
    readonly appearance: 'system' | 'light' | 'dark';
    readonly ground: 'neutral' | 'warm' | 'cool';
    readonly headingColor: 'dark' | 'main';
    /** Shows the catalog prices. */
    readonly prices: boolean;
}

/**
 * The look of a new website.
 *
 * @public
 */
export const defaultWebsiteSettings: IWebsiteSettings = Object.freeze({
    design: 'stage',
    mainColor: '#bf1818',
    secondColor: '#e3a11c',
    headingFont: 'inter',
    textFont: 'inter',
    corners: 'soft',
    spacing: 'normal',
    appearance: 'light',
    ground: 'neutral',
    headingColor: 'dark',
    prices: true,
});
