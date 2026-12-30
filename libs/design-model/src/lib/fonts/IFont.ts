/**
 * A checked font. Every font ships with the packages, no visitor data goes to a font service.
 *
 * @public
 * @typeParam TId - The identifier of this font.
 */
export interface IFont<TId extends string = string> {
    /**
     * The stored value. It is never renamed, removed or used for another font.
     *
     * @public
     * @readonly
     */
    readonly id: TId;

    /**
     * The name of the font. It is the same in every language.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * The complete `font-family` value. It names the font as a website loads it and by its plain name, as `fontFaces` writes it.
     *
     * @public
     * @readonly
     */
    readonly family: string;

    /**
     * Whether the letters have serifs.
     *
     * @public
     * @readonly
     */
    readonly serif: boolean;

    /**
     * Every device has the font, so nothing needs to load. A PDF cannot use it, because it embeds only shipped files.
     *
     * @public
     * @readonly
     */
    readonly system: boolean;

    /**
     * Whether the shipped files contain an own italic.
     *
     * @public
     * @readonly
     */
    readonly italic: boolean;

    /**
     * Whether the shipped files contain Cyrillic letters.
     *
     * @public
     * @readonly
     */
    readonly cyrillic: boolean;

    /**
     * Explains the character to an assistant that suggests a font. English, because the assistants are instructed in English.
     *
     * @public
     * @readonly
     */
    readonly description: string;
}
