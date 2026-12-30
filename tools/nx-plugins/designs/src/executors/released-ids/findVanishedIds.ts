// #region Imports

import type { IReleasedIds } from './IReleasedIds.js';

// #endregion

/**
 * Finds identifiers of the last release that the current list no longer has. Stored websites, emails and documents would lose their look.
 *
 * @public
 * @param released - The identifiers of the last release.
 * @param current - The identifiers of this source tree.
 * @returns Every vanished identifier with its kind in front.
 */
export function findVanishedIds(released: IReleasedIds, current: IReleasedIds): readonly string[] {
    return (['designs', 'fonts'] as const).flatMap((kind) => released[kind].filter((id) => !current[kind].includes(id)).map((id) => `${kind}/${id}`));
}
