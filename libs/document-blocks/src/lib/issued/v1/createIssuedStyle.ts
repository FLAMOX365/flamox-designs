// #region Imports

import type { IssuedSealedDocumentDesign } from '@flamox365/document-model';
import { brandGradientStops, contrastOf, mixColors, normalizeHexColor, readableTextOn, visibleOn } from './brandColors.js';
import type { IDocumentStyle } from '../../layouts/IDocumentStyle.js';
import type { IssuedTypeface } from './issuedTypefaces.js';

// #endregion

const WHITE = '#FFFFFF';
/** Color of an organization that has stored none. */
const STANDARD_DOCUMENT_COLOR = '#17324D';

/**
 * Measures and neutral colors a layout was drawn with.
 *
 * @public
 */
export interface IIssuedLayoutTraits {
    /**
     * The typeface of the layout.
     *
     * @public
     * @readonly
     */
    readonly typeface: IssuedTypeface;

    /**
     * The color of texts.
     *
     * @public
     * @readonly
     */
    readonly ink: string;

    /**
     * The color of quiet texts.
     *
     * @public
     * @readonly
     */
    readonly mute: string;

    /**
     * The color of thin lines.
     *
     * @public
     * @readonly
     */
    readonly line: string;

    /**
     * The size of texts in pixels.
     *
     * @public
     * @readonly
     */
    readonly fontSize: number;

    /**
     * The height of a line in pixels.
     *
     * @public
     * @readonly
     */
    readonly leading: number;

    /**
     * Radius of surfaces with square, soft and round corners.
     *
     * @public
     * @readonly
     */
    readonly radii: { readonly SQUARE: number; readonly SOFT: number; readonly ROUND: number };
}

/**
 * Resolves the look exactly as version 1 did.
 *
 * @public
 * @param design - The sealed design.
 * @param traits - The traits of the layout.
 * @returns The look.
 */
export function createIssuedStyle(design: IssuedSealedDocumentDesign, traits: IIssuedLayoutTraits): IDocumentStyle {
    const { settings } = design;
    const chosen = normalizeHexColor(settings.brandColor) ?? normalizeHexColor(design.brandColor) ?? STANDARD_DOCUMENT_COLOR;
    // A color that is hardly visible on white would leave out the edges of its surfaces.
    const brand = visibleOn(chosen, WHITE, 1.4);
    const accent = visibleOn(brand, WHITE);
    const tint = mixColors(brand, WHITE, 0.92);
    const isPrintFriendly = settings.surface === 'PRINT';
    const onBrand = readableTextOn(brand);
    const onTint = visibleOn(mixColors(brand, '#000000', 0.45), tint);
    const fill = isPrintFriendly ? tint : settings.surface === 'GRADIENT' ? { stops: brandGradientStops(brand, onBrand) } : brand;
    const onFill = isPrintFriendly ? onTint : onBrand;
    return {
        ink: traits.ink,
        mute: traits.mute,
        line: traits.line,
        fontSize: traits.fontSize,
        leading: traits.leading,
        accent,
        emphasis: traits.ink,
        title: traits.ink,
        headingRole: 'strong',
        headingTracking: () => 0,
        spacing: 1,
        second: isPrintFriendly ? tint : brand,
        onSecond: isPrintFriendly ? onTint : onBrand,
        secondText: accent,
        secondRule: brand,
        strong: brand,
        fill,
        onFill,
        solid: isPrintFriendly ? tint : brand,
        onSolid: isPrintFriendly ? onTint : onBrand,
        tile: isPrintFriendly ? tint : traits.ink,
        onTile: isPrintFriendly ? onTint : WHITE,
        tint,
        radius: traits.radii[settings.corners],
        isPrintFriendly,
        softRule: mixColors(brand, WHITE, 0.6),
        hasDarkFill: onFill === WHITE,
        needsLogoPlate: typeof fill !== 'string' || contrastOf(fill, WHITE) > 1.25,
    };
}
