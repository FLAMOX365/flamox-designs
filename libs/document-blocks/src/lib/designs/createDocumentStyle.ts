// #region Imports

import { Color, cornerOptions, createDesignColors, findDesignOption, headingStyle, spacingOptions } from '@flamox365/design-model';
import type { CurrentSealedDocumentDesign } from '@flamox365/document-model';
import type { DocumentPaint } from '../engine/DocumentCanvas.js';
import type { IDocumentStyle } from '../layouts/IDocumentStyle.js';
import type { IDocumentLayoutVersion } from './IDocumentLayoutVersion.js';

// #endregion

/**
 * Resolves the shared look for one document. The page stays white paper, so the ground only colors set-off areas, lines and texts.
 *
 * @public
 * @param design - The sealed design.
 * @param version - The drawing of the design.
 * @returns The colors and measures, readable for every color.
 * @throws A RangeError for an unknown choice.
 */
export function createDocumentStyle(design: CurrentSealedDocumentDesign, version: IDocumentLayoutVersion): IDocumentStyle {
    const { settings } = design;
    const colors = createDesignColors(settings, 'light', design.brandColor);
    const isPrintFriendly = settings.surface === 'PRINT';
    const main = surfaceOf(colors.main, colors.onMain, isPrintFriendly);
    const second = surfaceOf(colors.second, colors.onSecond, isPrintFriendly);
    const fill: DocumentPaint = settings.surface === 'GRADIENT' ? { stops: gradientOf(main, second.color) } : main.color.toString();
    return {
        ink: colors.text,
        emphasis: colors.strong,
        title: colors.title,
        headingRole: 'display',
        headingTracking: headingStyle(settings.headingFont).trackingAt,
        spacing: findDesignOption(spacingOptions, settings.spacing).factor,
        mute: colors.muted,
        line: colors.border,
        fontSize: version.fontSize,
        leading: version.leading,
        accent: colors.mainText,
        strong: colors.main,
        softRule: Color.parse(colors.main).mix(Color.white, 0.6).toString(),
        fill,
        onFill: main.text.toString(),
        solid: main.color.toString(),
        onSolid: main.text.toString(),
        tile: main.color.toString(),
        onTile: main.text.toString(),
        tint: isPrintFriendly ? main.color.toString() : colors.sunken,
        second: second.color.toString(),
        onSecond: second.text.toString(),
        secondText: colors.secondText,
        secondRule: colors.second,
        radius: findDesignOption(cornerOptions, settings.corners).radius * version.rounding,
        isPrintFriendly,
        hasDarkFill: !isPrintFriendly && main.text.luminance > 0.5,
        needsLogoPlate: typeof fill !== 'string' || main.color.contrastTo(Color.white) > 1.25,
    };
}

/** A colored surface with the text that is readable on it. */
interface ISurface {
    /** The color of the surface. */
    readonly color: Color;
    /** The color of the text. */
    readonly text: Color;
}

function surfaceOf(surface: string, text: string, isLight: boolean): ISurface {
    const color = Color.parse(surface);
    if (!isLight) return { color, text: Color.parse(text) };
    const tint = color.mix(Color.white, 0.92);
    return { color: tint, text: color.mix(Color.black, 0.45).readableOn(tint) };
}

/** From a deep main color over the main color to the second one, like the colored head of a website. */
function gradientOf({ color, text }: ISurface, second: Color): readonly [string, string, string] {
    return [color.mix(Color.black, 0.38).readableOn(text).toString(), color.toString(), second.readableOn(text).toString()];
}
