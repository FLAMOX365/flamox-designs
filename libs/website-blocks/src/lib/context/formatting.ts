import type { IProduct } from '@flamox365/website-model';

const numbers = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const wholeAmounts = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
const exactAmounts = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Writes an amount in euros, with cents only when there are some. */
export function formatPrice(amount: number): string {
    return `${(Number.isInteger(amount) ? wholeAmounts : exactAmounts).format(amount)} €`;
}

/** Writes the price of a product, with "ab" when the visitor can choose something. */
export function productPrice({ price, configuration }: IProduct): string {
    if (price === null) return 'Preis auf Anfrage';
    const hasChoices = [...(configuration?.base ?? []), ...(configuration?.options ?? [])].some(({ values }) => values.length > 1);
    return `${hasChoices ? 'ab ' : ''}${formatPrice(price)}`;
}

/** Writes a technical value. */
export function formatNumber(value: number): string {
    return numbers.format(value);
}

/** Writes the known dimensions of a product, or nothing without any. */
export function productSize({ width, height, depth }: IProduct): string {
    const known = [width, height, depth].filter((value) => value !== null);
    return known.length === 3 ? `${known.map(formatNumber).join(' × ')} cm` : '';
}

/** Splits a text into paragraphs of lines. */
export function paragraphs(text: string): string[][] {
    return text
        .split(/\n{2,}/u)
        .filter((paragraph) => paragraph.trim())
        .map((paragraph) => paragraph.split('\n'));
}

/** Selects records in the chosen order and leaves out those that no longer exist. */
export function pick<TRecord extends { readonly id: string }>(records: readonly TRecord[], ids: readonly string[]): TRecord[] {
    return ids.flatMap((id) => records.find((record) => record.id === id) ?? []);
}
