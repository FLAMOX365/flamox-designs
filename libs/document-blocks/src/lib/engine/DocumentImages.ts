// #region Imports

import type { SealedDocumentDesign, SealedDocumentImage } from '@flamox365/document-model';
import { PDFDocument, type PDFImage } from 'pdf-lib';

// #endregion

/**
 * Pictures of a design, embedded in the PDF.
 *
 * @public
 */
export interface IDocumentImages {
    /**
     * The logo.
     *
     * @public
     * @readonly
     */
    readonly logo: PDFImage | null;

    /**
     * The light logo for colored surfaces.
     *
     * @public
     * @readonly
     */
    readonly lightLogo: PDFImage | null;

    /**
     * The picture of the head.
     *
     * @public
     * @readonly
     */
    readonly picture: PDFImage | null;

    /**
     * The portrait of the contact.
     *
     * @public
     * @readonly
     */
    readonly portrait: PDFImage | null;

    /**
     * The awards with their logos.
     *
     * @public
     * @readonly
     */
    readonly awards: ReadonlyArray<{ readonly title: string; readonly image: PDFImage | null }>;

    /**
     * The pictures of the positions by their position number.
     *
     * @public
     * @readonly
     */
    readonly products: ReadonlyMap<number, PDFImage>;

    /**
     * Pictures of the content itself, such as signatures and photos.
     *
     * @public
     * @readonly
     */
    readonly attachments: ReadonlyMap<Uint8Array, PDFImage>;
}

/**
 * Embeds every picture of a sealed design and of the content.
 *
 * @public
 * @param document - The PDF.
 * @param design - The sealed design.
 * @param picture - The picture of the head.
 * @param attached - The pictures of the content.
 * @returns The embedded pictures.
 */
export async function embedDesignImages(
    document: PDFDocument,
    design: SealedDocumentDesign,
    picture: Uint8Array | null,
    attached: ReadonlyArray<Uint8Array>,
): Promise<IDocumentImages> {
    const sealed = async (image: SealedDocumentImage | null): Promise<PDFImage | null> =>
        image === null ? null : embedImage(document, Buffer.from(image.data, 'base64'));
    const awards: Array<{ title: string; image: PDFImage | null }> = [];
    for (const award of design.areas.awards) {
        awards.push({ title: award.title, image: await sealed(award.image) });
    }
    const products = new Map<number, PDFImage>();
    for (const { positionNumber, image } of design.productImages) {
        const embedded = await sealed(image);
        if (embedded) {
            products.set(positionNumber, embedded);
        }
    }
    const attachments = new Map<Uint8Array, PDFImage>();
    for (const data of attached) {
        attachments.set(data, await embedImage(document, data));
    }
    return {
        logo: await sealed(design.logo),
        lightLogo: await sealed(design.lightLogo),
        picture: picture === null ? null : await embedImage(document, picture),
        portrait: await sealed(design.areas.portrait),
        awards,
        products,
        attachments,
    };
}

/**
 * Embeds a PNG or JPEG file.
 *
 * @public
 * @param document - The PDF.
 * @param file - The file.
 * @returns The embedded picture.
 */
export function embedImage(document: PDFDocument, file: Uint8Array): Promise<PDFImage> {
    // The library reads JPEG files from the start of the underlying memory, which small Node buffers share.
    const data = Uint8Array.from(file);
    return data[0] === 0x89 ? document.embedPng(data) : document.embedJpg(data);
}
