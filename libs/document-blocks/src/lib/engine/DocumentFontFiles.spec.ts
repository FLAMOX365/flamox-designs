// #region Imports

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { documentFontFolder } from '../documentFontFolder.js';
import { DocumentFontFiles } from './DocumentFontFiles.js';
import type { IDocumentFontSource } from './IDocumentFontSource.js';

// #endregion

const path = 'noto-v1/NotoSans-Regular.ttf';

function createSource() {
    const load = vi.fn<IDocumentFontSource['load']>((file) => readFile(resolve(documentFontFolder(), file)));
    return { load, files: new DocumentFontFiles({ load }) };
}

describe('DocumentFontFiles', () => {
    it('reads a file once for concurrent and later documents', async () => {
        const { load, files } = createSource();

        const [first, second] = await Promise.all([files.load(path), files.load(path)]);
        const later = await files.load(path);

        expect(load).toHaveBeenCalledExactlyOnceWith(path);
        expect(second).toBe(first);
        expect(later).toBe(first);
    });

    it('passes a failed read on and tries again for the next document', async () => {
        const { load, files } = createSource();
        const failure = new Error('Font resource unavailable');
        load.mockRejectedValueOnce(failure);

        await expect(files.load(path)).rejects.toBe(failure);
        await expect(files.load(path)).resolves.toEqual(await readFile(resolve(documentFontFolder(), path)));
    });

    it.each([0, 2 * 1024 * 1024 + 1])('rejects a file of %s bytes without keeping it', async (size) => {
        const { load, files } = createSource();
        load.mockResolvedValueOnce(Buffer.alloc(size));

        await expect(files.load(path)).rejects.toThrow('Invalid document font file.');
        await expect(files.load(path)).resolves.toBeInstanceOf(Buffer);
    });
});
