// #region Imports

import { describe, expect, it } from 'vitest';
import { standardIssuedDocumentDesign } from '../issued/v1/standardIssuedDocumentDesign.js';
import { defaultDocumentDesign } from '../settings/defaultDocumentDesign.js';
import type { CurrentSealedDocumentDesign } from './CurrentSealedDocumentDesign.js';
import { readSealedDocumentDesign } from './readSealedDocumentDesign.js';

// #endregion

const issued = {
    ...standardIssuedDocumentDesign,
    designVersion: 3,
    settings: { ...standardIssuedDocumentDesign.settings, layout: 'PERSONAL', font: 'JAKARTA' },
};
const current: CurrentSealedDocumentDesign = { ...standardIssuedDocumentDesign, schemaVersion: 2, settings: defaultDocumentDesign, layoutVersion: 1 };

describe('readSealedDocumentDesign', () => {
    it.each([null, undefined])('gives a document without a sealed design the look of its time', (sealed) => {
        expect(readSealedDocumentDesign(sealed)).toBe(standardIssuedDocumentDesign);
    });

    it.each([issued, current])('reads every sealed form without changing it', (sealed) => {
        expect(readSealedDocumentDesign(JSON.parse(JSON.stringify(sealed)))).toEqual(sealed);
    });

    it.each([
        ['settings of today in an issued form', { ...issued, settings: current.settings }],
        ['issued settings in the form of today', { ...current, settings: issued.settings }],
        ['a form of today without the version of the drawing', { ...current, layoutVersion: undefined }],
        ['an unknown design', { ...current, settings: { ...current.settings, design: 'unknown' } }],
        ['a form nobody ever sealed', { ...current, schemaVersion: 3 }],
        ['an unknown entry', { ...issued, unknown: true }],
    ])('refuses %s', (_name, sealed) => {
        expect(() => readSealedDocumentDesign(sealed)).toThrow();
    });
});
