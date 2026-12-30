// #region Imports

import { type DesignTemplateId, findDesignTemplate } from '@flamox365/design-model';
import { starterImageUrls } from '@flamox365/website-blocks';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

// #endregion

const folder = new URL('../../../../libs/website-blocks/src/lib/assets/starter/', import.meta.url);

/** The address of the picture that a template shows. */
export function starterPictureUrl(id: DesignTemplateId): string {
    return starterImageUrls[findDesignTemplate(id).picture]?.src ?? '';
}

/** The picture of a template as JPEG file, the format a PDF embeds. */
export async function starterPictureFile(id: DesignTemplateId): Promise<Buffer> {
    const name = findDesignTemplate(id).picture.replace('starter:', '');
    return sharp(await readFile(new URL(`${name}.webp`, folder)))
        .jpeg({ quality: 86 })
        .toBuffer();
}
