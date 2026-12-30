// #region Imports

import type { MailImageReference } from './MailImageReference.js';
import { TENANT_LOGO_CID } from './tenantLogoCid.js';

// #endregion

const uuid = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const picturePattern = new RegExp(`^mail-picture-(${uuid})-(\\d{2,4})x(\\d{2,4})$`, 'u');
const namedPattern = new RegExp(`^mail-(light-logo|award)-(${uuid})$`, 'u');
const portraitPattern = /^mail-portrait-(\d{1,10})$/u;

/**
 * Reads the picture behind a content identifier.
 *
 * @public
 * @param cid - The content identifier without `cid:`.
 * @returns The picture, or `null` for an unknown identifier.
 */
export function parseMailImageCid(cid: string): MailImageReference | null {
    if (cid === TENANT_LOGO_CID) return { kind: 'TENANT_LOGO' };
    const [, pictureId, width, height] = picturePattern.exec(cid) ?? [];
    if (pictureId !== undefined) return { kind: 'PICTURE', id: pictureId, width: Number(width), height: Number(height) };
    const [, kind, id] = namedPattern.exec(cid) ?? [];
    if (id !== undefined) return { kind: kind === 'award' ? 'AWARD' : 'LIGHT_LOGO', id };
    const [, userId] = portraitPattern.exec(cid) ?? [];
    return userId === undefined ? null : { kind: 'PORTRAIT', userId: Number(userId) };
}
