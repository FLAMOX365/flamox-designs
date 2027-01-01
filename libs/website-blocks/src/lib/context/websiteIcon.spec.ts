// #region Imports

import type { IWebsiteSettings } from '@flamox365/website-model';
import { reiconFlame } from '@pixel-brewery/mosaik-icons/reicon';
import { describe, expect, it } from 'vitest';
import { websiteIcon } from './websiteIcon.js';

// #endregion

describe('websiteIcon', () => {
    it('is a drawing in the main color of the website', () => {
        const icon = websiteIcon({ mainColor: '#355641', secondColor: '#c7864b', ground: 'neutral' } as unknown as IWebsiteSettings);
        const [type = '', drawing = ''] = icon.split(',');
        expect(type).toBe('data:image/svg+xml');
        expect(decodeURIComponent(drawing)).toContain('fill="#355641"');
        expect(decodeURIComponent(drawing)).not.toContain('currentColor');
        const [, flame = ''] = / d="([^"]+)"/u.exec(reiconFlame.body) ?? [];
        expect(decodeURIComponent(drawing)).toContain(flame);
    });
});
