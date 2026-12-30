// #region Imports

import { Color, type IDesignColors } from '@flamox365/design-model';
import type { IEmailSurfaces } from '../models/IEmailSurfaces.js';
import type { IEmailScheme } from './IEmailScheme.js';

// #endregion

const NIGHT = '#1c1512';

/** Distributes the colors of the chosen look to the roles of an email. */
export function createScheme(surfaces: IEmailSurfaces, colors: IDesignColors, hasGradient: boolean): IEmailScheme {
    return {
        palette: {
            ground: colors[surfaces.ground],
            card: colors[surfaces.card],
            panel: colors[surfaces.panel],
            tint: colors[surfaces.tint],
            line: colors[surfaces.line],
            text: colors.text,
            strong: colors.strong,
            title: colors.title,
            mute: colors.muted,
            link: colors.mainText,
            brand: colors.main,
            onBrand: colors.onMain,
            // The website sets its pictures into the same dark surface, in light and dark.
            night: NIGHT,
            onNight: Color.white.toString(),
            second: colors.second,
            accent: colors.secondText,
        },
        brandGradient: hasGradient ? gradientOf(colors) : null,
    };
}

/** From a deep main color over the main color to the second one, like the colored head of a website. The text on it stays readable. */
function gradientOf({ main, onMain, second }: IDesignColors): string {
    const text = Color.parse(onMain);
    const deep = Color.parse(main).mix(Color.black, 0.38).readableOn(text);
    return `linear-gradient(130deg,${deep} 0%,${main} 48%,${Color.parse(second).readableOn(text)} 100%)`;
}
