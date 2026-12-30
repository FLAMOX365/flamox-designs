// #region Imports

import { describe, expect, it } from 'vitest';
import type { MailImageReference } from './MailImageReference.js';
import { parseMailImageCid } from './parseMailImageCid.js';
import { toMailImageCid } from './toMailImageCid.js';

// #endregion

const id = '11111111-1111-4111-8111-11111111abcd';

describe('parseMailImageCid', () => {
    it.each<MailImageReference>([
        { kind: 'TENANT_LOGO' },
        { kind: 'PICTURE', id, width: 640, height: 320 },
        { kind: 'LIGHT_LOGO', id },
        { kind: 'AWARD', id },
        { kind: 'PORTRAIT', userId: 7 },
    ])('reads back what toMailImageCid writes for $kind', (reference) => {
        expect(parseMailImageCid(toMailImageCid(reference))).toEqual(reference);
    });

    it.each(['', 'unknown', `mail-picture-${id}`, 'mail-award-../secret', 'mail-portrait-7x'])('knows no picture behind "%s"', (cid) => {
        expect(parseMailImageCid(cid)).toBeNull();
    });
});
