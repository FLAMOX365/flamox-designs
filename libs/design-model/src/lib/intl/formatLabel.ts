/**
 * Fills the values into a label.
 *
 * @public
 * @param label - The label, for example `Page {0} of {1}`.
 * @param values - The values in the order of their numbers.
 * @returns The label with its values. A missing value stays empty.
 */
export function formatLabel(label: string, ...values: readonly (string | number)[]): string {
    return label.replace(/\{(\d)\}/gu, (_, index: string) => String(values[Number(index)] ?? ''));
}
