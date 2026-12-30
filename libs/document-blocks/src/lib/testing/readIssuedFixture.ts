// #region Imports

import type { IDocumentContent, IssuedSealedDocumentDesign } from '@flamox365/document-model';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// #endregion

/**
 * Invented documents with the fingerprints of the files they were issued as.
 *
 * @public
 */
export interface IIssuedFixture {
    /**
     * A head picture as JPEG file.
     *
     * @public
     * @readonly
     */
    readonly picture: Buffer;

    /**
     * The contents by their name.
     *
     * @public
     * @readonly
     */
    readonly contents: Readonly<Record<string, IDocumentContent>>;

    /**
     * The sealed designs by their name.
     *
     * @public
     * @readonly
     */
    readonly designs: Readonly<Record<string, IssuedSealedDocumentDesign>>;

    /**
     * The SHA-256 of every file by `design/layout/content`.
     *
     * @public
     * @readonly
     */
    readonly hashes: Readonly<Record<string, string>>;
}

const folder = resolve(import.meta.dirname, '../../../tests/issued-v1');

/**
 * Reads the fixture. Files and dates are stored as objects, because JSON knows neither.
 *
 * @public
 * @returns The fixture.
 */
export function readIssuedFixture(): IIssuedFixture {
    const inputs = JSON.parse(readFileSync(resolve(folder, 'inputs.json'), 'utf8'), revive) as Omit<IIssuedFixture, 'hashes'>;
    const hashes = JSON.parse(readFileSync(resolve(folder, 'hashes.json'), 'utf8')) as IIssuedFixture['hashes'];
    return { ...inputs, hashes };
}

function revive(_key: string, value: unknown): unknown {
    if (value === null || typeof value !== 'object') return value;
    if ('$buffer' in value) return Buffer.from(String(value.$buffer), 'base64');
    return '$date' in value ? new Date(String(value.$date)) : value;
}
