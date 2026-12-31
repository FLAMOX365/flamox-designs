// #region Imports

import { describe, expect, it } from 'vitest';
import { parsePreviewMessage } from './PreviewMessage.js';

// #endregion

describe('parsePreviewMessage', () => {
    it('reads messages of the designer', () => {
        expect(parsePreviewMessage({ type: 'website-preview:mark', blockId: 'block-1' })).toEqual({
            type: 'website-preview:mark',
            blockId: 'block-1',
            scroll: false,
        });
        const names = { type: 'website-preview:names', names: { projects: 'Kundenprojekte' } };
        expect(parsePreviewMessage(names)).toEqual(names);
    });

    it.each([undefined, null, 'website-preview:ready', { type: 'other' }, { type: 'website-preview:load' }, { type: 'website-preview:select', blockId: 5 }])(
        'ignores %o',
        (value) => {
            expect(parsePreviewMessage(value)).toBeUndefined();
        },
    );
});
