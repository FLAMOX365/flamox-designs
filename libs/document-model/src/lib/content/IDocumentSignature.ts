/**
 * A field for a signature.
 *
 * @public
 */
export interface IDocumentSignature {
    /**
     * The text below the field.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The signature as PNG file. Without one the field stays empty for signing on paper.
     *
     * @public
     * @readonly
     */
    readonly signaturePng: Uint8Array | null;

    /**
     * Where and when the document was signed.
     *
     * @public
     * @readonly
     */
    readonly placeAndDate: string | null;
}
