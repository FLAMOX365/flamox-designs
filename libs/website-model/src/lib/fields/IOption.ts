/**
 * One selectable entry.
 *
 * @public
 */
export interface IOption<TValue extends string = string> {
    readonly value: TValue;
    readonly label: string;
    /** Tells what the choice means, right where it is made. */
    readonly description?: string;
}
