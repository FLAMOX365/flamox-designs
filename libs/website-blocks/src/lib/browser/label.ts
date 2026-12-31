import type { BrowserLabel } from '../context/browserLabels.js';

/** The page carries the labels of the scripts in its own language. */
const labels = JSON.parse(document.getElementById('website-labels')?.textContent ?? '{}') as Readonly<Partial<Record<BrowserLabel, string>>>;

/** Finds a label and fills in its values. */
export function label(name: BrowserLabel, ...values: readonly (string | number)[]): string {
    return (labels[name] ?? '').replace(/\{(\d)\}/gu, (_, index: string) => String(values[Number(index)] ?? ''));
}
