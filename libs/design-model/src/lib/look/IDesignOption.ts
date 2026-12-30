/**
 * One choice of a design property, for example rounded corners.
 *
 * @public
 * @typeParam TId - The identifier of this choice.
 */
export interface IDesignOption<TId extends string = string> {
    /**
     * The stored value. It is never renamed, removed or used for another choice.
     *
     * @public
     * @readonly
     */
    readonly id: TId;

    /**
     * The English name. An application translates it by the identifier and shows this one until it has a translation.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * Explains the choice to an assistant. English, because the assistants are instructed in English.
     *
     * @public
     * @readonly
     */
    readonly description: string;
}
