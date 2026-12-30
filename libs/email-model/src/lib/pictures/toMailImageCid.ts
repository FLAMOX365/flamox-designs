// #region Imports

import type { MailImageReference } from './MailImageReference.js';
import { TENANT_LOGO_CID } from './tenantLogoCid.js';

// #endregion

/**
 * Writes the content identifier that names a picture completely, so a stored email finds its pictures again.
 *
 * @public
 * @param reference - The picture.
 * @returns The content identifier without `cid:`.
 */
export function toMailImageCid(reference: MailImageReference): string {
    switch (reference.kind) {
        case 'TENANT_LOGO':
            return TENANT_LOGO_CID;
        case 'PICTURE':
            return `mail-picture-${reference.id.toLowerCase()}-${reference.width}x${reference.height}`;
        case 'LIGHT_LOGO':
            return `mail-light-logo-${reference.id.toLowerCase()}`;
        case 'AWARD':
            return `mail-award-${reference.id.toLowerCase()}`;
        case 'PORTRAIT':
            return `mail-portrait-${reference.userId}`;
    }
}
