/**
 * What a design means for one medium.
 *
 * @public
 */
export interface IDesignMedium {
    /**
     * Explains the look to an assistant that suggests a design. English, because the assistants are instructed in English.
     *
     * @public
     * @readonly
     */
    readonly description: string;

    /**
     * The format in which the design shows its main picture.
     *
     * @public
     * @readonly
     */
    readonly picture: 'portrait' | 'landscape';
}
