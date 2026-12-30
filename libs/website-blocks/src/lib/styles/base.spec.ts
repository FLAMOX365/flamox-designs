// #region Imports

import { groundOptions } from '@flamox365/design-model';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// #endregion

const variables = {
    background: 'background',
    surface: 'surface',
    'surface-sunken': 'sunken',
    text: 'text',
    'text-strong': 'strong',
    'text-muted': 'muted',
    border: 'border',
} as const;
const styleSheet = readFileSync(new URL('./base.css', import.meta.url), 'utf8');
const expand = (color: string) => (color.length === 4 ? `#${[...color.slice(1)].map((digit) => digit + digit).join('')}` : color);

describe('base.css', () => {
    it('holds exactly the colors of the neutral ground that every other medium takes from the directory', () => {
        const neutral = groundOptions.find(({ id }) => id === 'neutral');

        for (const [variable, name] of Object.entries(variables)) {
            const [, light = '', dark = ''] = new RegExp(`--${variable}: light-dark\\((#\\w+), (#\\w+)\\)`, 'u').exec(styleSheet) ?? [];

            expect([variable, expand(light), expand(dark)]).toEqual([variable, neutral?.light[name], neutral?.dark[name]]);
        }
    });
});
