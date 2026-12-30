// #region Imports

import type { FontId, IDesignTemplateLook, ShippedFontId } from '@flamox365/design-model';
import type { DocumentDesignSettings } from '../settings/DocumentDesignSettings.js';

// #endregion

/** A document embeds its fonts. These two only exist on a device, so the most similar shipped ones stand in. */
const EMBEDDED = { georgia: 'source-serif-4', arial: 'inter' } as const satisfies Record<Exclude<FontId, ShippedFontId>, ShippedFontId>;

const embedded = (font: FontId): ShippedFontId => (font === 'georgia' || font === 'arial' ? EMBEDDED[font] : font);

/**
 * The part of a look that a document knows. It is always light and only uses fonts it can embed.
 *
 * @public
 * @param look - The look of a template.
 * @returns The settings of a document.
 */
export function documentTemplateLook({
    design,
    mainColor,
    secondColor,
    headingFont,
    textFont,
    corners,
    spacing,
    ground,
    headingColor,
}: IDesignTemplateLook): Omit<IDesignTemplateLook, 'appearance' | 'headingFont' | 'textFont'> & Pick<DocumentDesignSettings, 'headingFont' | 'textFont'> {
    return {
        design,
        mainColor,
        secondColor,
        headingFont: embedded(headingFont),
        textFont: embedded(textFont),
        corners,
        spacing,
        ground,
        headingColor,
    };
}
