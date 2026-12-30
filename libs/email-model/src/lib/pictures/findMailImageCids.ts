const sourcePattern = /\bsrc="cid:([^"]+)"/gu;

/**
 * Finds the pictures that an email shows.
 *
 * @public
 * @param html - The rendered email.
 * @returns Every content identifier once, without `cid:`.
 */
export function findMailImageCids(html: string): ReadonlyArray<string> {
    return [...new Set([...html.matchAll(sourcePattern)].map((match) => match[1] as string))];
}
