// #region Imports

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { documentFontFolder } from '../documentFontFolder.js';
import type { IDocumentFontSource } from './IDocumentFontSource.js';

// #endregion

const MAXIMUM_FONT_BYTES = 2 * 1024 * 1024;

/**
 * Reads the bundled font files of the documents once per process. No path from outside is accepted.
 *
 * @public
 */
export class DocumentFontFiles {
    // #region Fields

    private readonly _source: string | IDocumentFontSource;
    private readonly _files = new Map<string, Promise<Uint8Array>>();

    // #endregion

    // #region Ctor

    /**
     * Creates an empty cache.
     *
     * @public
     * @param source - Resources of the application, or the folder that contains `documents-v1` and `noto-v1`.
     */
    public constructor(source: string | IDocumentFontSource = documentFontFolder()) {
        this._source = source;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Reads a file once and keeps it.
     *
     * @public
     * @param path - The path.
     * @returns The content of the file.
     */
    public load(path: string): Promise<Uint8Array> {
        const known = this._files.get(path);
        if (known) {
            return known;
        }
        const pending = this.read(path).catch((error: unknown) => {
            // A failed read must not stay in the cache, so that the next document tries again.
            this._files.delete(path);
            throw error;
        });
        this._files.set(path, pending);
        return pending;
    }

    private async read(path: string): Promise<Uint8Array> {
        const data = typeof this._source === 'string' ? await readFile(resolve(this._source, path)) : await this._source.load(path);
        if (data.byteLength === 0 || data.byteLength > MAXIMUM_FONT_BYTES) {
            throw new Error('Invalid document font file.');
        }
        return data;
    }

    // #endregion
}
