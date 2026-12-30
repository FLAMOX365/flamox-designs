// #region Imports

import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { documentFontFiles } from './documentFontFiles.js';
import { documentFontFolder } from './documentFontFolder.js';

// #endregion

describe('documentFontFiles', () => {
    it('names exactly the font files of the package', () => {
        const files = readdirSync(documentFontFolder(), { recursive: true })
            .map((path) => String(path).replaceAll('\\', '/'))
            .filter((path) => path.endsWith('.ttf'))
            .sort();

        expect(documentFontFiles).toEqual(files);
    });
});
