/**
 * The font files of one cut.
 *
 * @public
 */
export interface IDocumentFontCut {
    /**
     * The start of the paths below the folder `fonts`: the folder, the name of the font and the name of the cut.
     *
     * @public
     * @readonly
     */
    readonly path: string;

    /**
     * The font that prints the characters both files of the cut lack.
     *
     * @public
     * @readonly
     */
    readonly fallback: 'NotoSans-Regular' | 'NotoSans-Bold' | 'NotoSerif-Regular' | 'NotoSerif-Bold';
}
