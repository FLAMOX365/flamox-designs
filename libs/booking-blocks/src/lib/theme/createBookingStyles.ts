// #region Imports

import type { BookingDesignSettings } from '@flamox365/booking-model';
import { createDesignColors, findDesignOption, findFont, headingStyle, spacingOptions } from '@flamox365/design-model';

// #endregion

/**
 * The style sheet variables of a page for everything the theme has no place for: the set-off ground, both colors, headings and spacing.
 *
 * @private
 * @param settings - The look of the page.
 * @param organizationColor - The color of the organization.
 * @returns The variables with their values.
 */
export function createBookingStyles(settings: BookingDesignSettings, organizationColor?: string | null) {
    const light = createDesignColors(settings, 'light', organizationColor);
    const dark = createDesignColors(settings, 'dark', organizationColor);
    const heading = headingStyle(settings.headingFont);
    return {
        '--booking-sunken': `light-dark(${light.sunken}, ${dark.sunken})`,
        '--booking-main': light.main,
        '--booking-second': light.second,
        '--booking-title-color': `light-dark(${light.title}, ${dark.title})`,
        '--booking-heading-font': findFont(settings.headingFont).family,
        '--booking-heading-weight': String(heading.weight),
        '--booking-heading-tracking': `${heading.tracking}em`,
        '--booking-spacing': String(findDesignOption(spacingOptions, settings.spacing).factor),
    } as const;
}
