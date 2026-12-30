// #region Imports

import {
    appearanceOptions,
    cornerOptions,
    defaultDesign,
    defaultFont,
    designs,
    fonts,
    groundOptions,
    headingColorOptions,
    spacingOptions,
    type DesignAppearance,
    type DesignCorners,
    type DesignGround,
    type DesignHeadingColor,
    type DesignId,
    type DesignSpacing,
    type FontId,
} from '@flamox365/design-model';
import { z } from 'zod';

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
    corners: oneOf(cornerOptions),
    spacing: oneOf(spacingOptions),
    appearance: oneOf(appearanceOptions),
    ground: oneOf(groundOptions),
    headingColor: oneOf(headingColorOptions),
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
    readonly corners: DesignCorners;
    readonly spacing: DesignSpacing;
    readonly appearance: DesignAppearance;
    readonly ground: DesignGround;
    readonly headingColor: DesignHeadingColor;
    /** Shows the catalog prices. */
    readonly prices: boolean;
}

/**
 * The look of a new website.
 *
 * @public
 */
export const defaultWebsiteSettings: IWebsiteSettings = Object.freeze({
    design: defaultDesign.id,
    mainColor: '#bf1818',
    secondColor: '#e3a11c',
    headingFont: defaultFont.id,
    textFont: defaultFont.id,
    corners: 'soft',
    spacing: 'normal',
    appearance: 'light',
    ground: 'neutral',
    headingColor: 'dark',
    prices: true,
});
