// #region Imports

import type { IDesignOption } from './IDesignOption.js';
import type { IGroundColors } from './IGroundColors.js';

// #endregion

type Ground = IDesignOption & { readonly light: IGroundColors; readonly dark: IGroundColors };

const directory = [
    {
        id: 'neutral',
        name: 'Neutral',
        description: 'calm white and gray',
        light: {
            background: '#fdfdfc',
            surface: '#ffffff',
            sunken: '#f4f2ef',
            deep: '#f4f2ef',
            text: '#373737',
            strong: '#1f1e1d',
            muted: '#6a6764',
            border: '#e0dcd8',
            contrast: '#f4f2ef',
        },
        dark: {
            background: '#282828',
            surface: '#313131',
            sunken: '#1f1f1f',
            deep: '#1f1f1f',
            text: '#ededed',
            strong: '#ffffff',
            muted: '#b4b1ae',
            border: '#474747',
            contrast: '#313131',
        },
    },
    {
        id: 'warm',
        name: 'Warm',
        description: 'cream and brown, homely',
        light: {
            background: '#fffbf4',
            surface: '#fffbf4',
            sunken: '#f2e7d6',
            deep: '#e9dac4',
            text: '#3a2d25',
            strong: '#3a2d25',
            muted: '#625549',
            border: '#d7c7b1',
            contrast: '#e9dac4',
        },
        dark: {
            background: '#25201c',
            surface: '#2f2924',
            sunken: '#1d1916',
            deep: '#181411',
            text: '#eee7df',
            strong: '#ffffff',
            muted: '#beb3a8',
            border: '#4a4038',
            contrast: '#2f2924',
        },
    },
    {
        id: 'cool',
        name: 'Cool',
        description: 'blue gray, technical',
        light: {
            background: '#fbfcfe',
            surface: '#ffffff',
            sunken: '#eef2f6',
            deep: '#dde4ec',
            text: '#313a44',
            strong: '#1b232c',
            muted: '#566370',
            border: '#d3dbe3',
            contrast: '#dde4ec',
        },
        dark: {
            background: '#22262b',
            surface: '#2b3036',
            sunken: '#1b1e22',
            deep: '#16191c',
            text: '#e8ecf0',
            strong: '#ffffff',
            muted: '#adb6bf',
            border: '#434a52',
            contrast: '#313131',
        },
    },
] as const satisfies readonly Ground[];

/**
 * The identifier of a ground.
 *
 * @public
 */
export type DesignGround = (typeof directory)[number]['id'];

/**
 * Every ground with its colors for light and dark.
 *
 * @public
 */
export const groundOptions: readonly (Ground & IDesignOption<DesignGround>)[] = Object.freeze([...directory]);
