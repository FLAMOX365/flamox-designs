// #region Imports

import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { DocumentPdfRenderer } from '../../DocumentPdfRenderer.js';
import { germanLabels } from '../../testing/germanLabels.js';
import { readIssuedFixture } from '../../testing/readIssuedFixture.js';

// #endregion

const { contents, designs, hashes, picture } = readIssuedFixture();
const renderer = new DocumentPdfRenderer();

// Customers hold these files. A difference is never fixed by new hashes, only by restoring the drawing.
describe('issued documents', () => {
    it.each(Object.keys(hashes))('draws %s as it was issued', async (key) => {
        const [design, layout, kind] = key.split('/') as [string, string, string];
        const sealed = designs[design]!;
        const settings = { ...sealed.settings, layout: layout as typeof sealed.settings.layout };

        const pdf = await renderer.render(contents[kind]!, { ...sealed, settings }, germanLabels, design === 'full' ? picture : null);

        expect(createHash('sha256').update(pdf).digest('hex')).toBe(hashes[key]);
    });
});
