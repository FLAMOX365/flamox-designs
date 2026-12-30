/**
 * No font of the document contains a character of a text that must be printed exactly as it was written.
 *
 * @public
 */
export class UnprintableCharacterError extends Error {
    // #region Fields
    // #endregion

    // #region Ctor

    /**
     * Creates the error.
     *
     * @public
     */
    public constructor() {
        super('A document font lacks a character of the text.');
        this.name = UnprintableCharacterError.name;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods
    // #endregion
}
