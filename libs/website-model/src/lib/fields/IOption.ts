/**
 * One selectable entry.
 *
 * @public
 */
export interface IOption<TValue extends string = string> {
    readonly value: TValue;
    readonly label: string;
}
