/**
 * Reads the font files of the documents from wherever the application keeps them.
 *
 * @public
 */
export interface IDocumentFontSource {
    /**
     * Reads one file.
     *
     * @public
     * @param path - The path below the folder `fonts` of this package.
     * @returns The content of the file.
     */
    load(path: string): Promise<Uint8Array>;
}
