// #region Imports

import { describe, expect, it } from 'vitest';
import { findMailImageCids } from './findMailImageCids.js';

// #endregion

describe('findMailImageCids', () => {
    it('names every attached picture once and leaves out loaded ones', () => {
        const html = '<img src="cid:first"><img src="https://example.org/a.png"><img src="cid:second"><img src="cid:first">';

        expect(findMailImageCids(html)).toEqual(['first', 'second']);
    });
});
