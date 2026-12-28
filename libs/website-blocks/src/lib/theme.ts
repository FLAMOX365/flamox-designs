// #region Imports

import { Color, defaultWebsiteSettings, WebsiteTheme, type IWebsiteSettings } from '@flamox365/website-model';
import type { MosaikThemeResolver } from '@pixel-brewery/mosaik-elements-astro/integration';
import { createJoyTheme, JoyTheme, type ITheme } from '@pixel-brewery/mosaik-themes';

// #endregion

declare global {
    namespace App {
        interface Locals {
            /** The look of the shown website. `WebsitePage` writes it, the theme reads it. */
            websiteSettings?: IWebsiteSettings;
        }
    }
}

const joy = JoyTheme.JOY_THEME;
const generator = createJoyTheme()();

/** Shows Joy in the colors, the font and the corners of the requested website. */
const resolveTheme: MosaikThemeResolver = ({ locals }) => {
    const settings = locals.websiteSettings ?? defaultWebsiteSettings;
    const { variables } = new WebsiteTheme(settings);
    const fontFamily = `${variables['text-font']}, system-ui, sans-serif`;
    const palette = (mode: 'light' | 'dark') => {
        const ramp = (color: string) => generator.generatePalette(Color.parse(color).asSurface().toString() as `#${string}`, mode);
        return { ...joy.palette[mode], primary: ramp(settings.mainColor), secondary: ramp(settings.secondColor) };
    };
    return {
        ...joy,
        palette: { light: palette('light'), dark: palette('dark') },
        fontFamily,
        typography: Object.fromEntries(
            Object.entries(joy.typography).map(([name, typography]) => [name, { ...typography, fontFamily, letterSpacing: 'normal' }]),
        ) as unknown as ITheme['typography'],
        layout: { radius: (variables['radius'] ?? '8px') as ITheme['layout']['radius'], space: '6px', thickness: '1px' },
    };
};

export default resolveTheme;
