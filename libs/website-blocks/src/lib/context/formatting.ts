const currency = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });

/** Writes an amount in whole euros. */
export function formatPrice(amount: number): string {
    return `${currency.format(amount)} €`;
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
