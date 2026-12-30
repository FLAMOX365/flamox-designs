// #region Imports

import { cornerOptions, findDesignOption, findFont, headingStyle, type IFont, spacingOptions } from '@flamox365/design-model';
import type { EmailDesignSettings } from '@flamox365/email-model';
import { createPaint } from './createPaint.js';
import type { IEmailLayout } from './models/IEmailLayout.js';
import type { IEmailRenderContext } from './models/IEmailRenderContext.js';

// #endregion

const SOFT_RADIUS = findDesignOption(cornerOptions, 'soft').radius;

/** Fonts that every device has. Mail programs that load no fonts show them. */
export function installedFonts(font: IFont): string {
    return font.serif ? "Georgia,'Times New Roman',serif" : 'Arial,Helvetica,sans-serif';
}

/** Turns the chosen look into the measures and helpers of one email. */
export function createContext(layout: IEmailLayout, settings: EmailDesignSettings, senderColor: string | null): IEmailRenderContext {
    const { radius: chosenRadius } = findDesignOption(cornerOptions, settings.corners);
    const { factor } = findDesignOption(spacingOptions, settings.spacing);
    return {
        paint: createPaint(layout.surfaces, settings, senderColor),
        text: layout.text,
        area: layout.area,
        headingFace: { stack: stackOf(findFont(settings.headingFont)), ...headingStyle(settings.headingFont) },
        textFace: { stack: stackOf(findFont(settings.textFont)), weight: 400, tracking: 0, trackingAt: () => 0 },
        round: (radius) => Math.round((radius * chosenRadius) / SOFT_RADIUS),
        space: (distance) => Math.round(distance * factor),
    };
}

function stackOf(font: IFont): string {
    return font.system ? installedFonts(font) : `'${font.name}',${installedFonts(font)}`;
}
