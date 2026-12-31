// #region Imports

import type { IProduct } from '@flamox365/website-model';

// #endregion

/** Splits a text into paragraphs of lines. */
export function paragraphs(text: string): string[][] {
    return text
        .split(/\n{2,}/u)
        .filter((paragraph) => paragraph.trim())
        .map((paragraph) => paragraph.split('\n'));
}

/** Selects records in the chosen order and leaves out those that no longer exist. Without a selection it returns all of them. */
export function pick<TRecord extends { readonly id: string }>(records: readonly TRecord[], ids: readonly string[]): TRecord[] {
    if (!ids.length) return [...records];
    return ids.flatMap((id) => records.find((record) => record.id === id) ?? []);
}

/** Writes the manufacturer and the kind of a product. Spare parts and accessories have no kind that says something. */
export function productKind({ manufacturer, categoryName }: Pick<IProduct, 'manufacturer' | 'categoryName'>): string {
    return [manufacturer, categoryName].filter(Boolean).join(', ');
}

/** The first letters of the first and the last name, for example `AB`. */
export function initials(name: string): string {
    const words = name.split(/\s+/u).filter(Boolean);
    return [words[0], words.length > 1 ? words.at(-1) : undefined].map((word) => word?.[0]?.toUpperCase() ?? '').join('');
}
