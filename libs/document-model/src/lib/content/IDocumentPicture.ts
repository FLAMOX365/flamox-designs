/**
 * A picture that belongs to the content, such as a photo of a report.
 *
 * @public
 */
export interface IDocumentPicture {
    /**
     * The PNG or JPEG file.
     *
     * @public
     * @readonly
     */
    readonly data: Uint8Array;

    /**
     * The text below the picture.
     *
     * @public
     * @readonly
     */
    readonly caption: string;
}
