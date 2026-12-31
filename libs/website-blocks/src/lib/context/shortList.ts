interface IShortList {
    readonly isLong: boolean;
    /** Classes of the list. The styles hide what goes beyond the shown entries until the visitor asks for it. */
    readonly names: string | false;
}

/** A long list begins with its first entries. A button for one or two more would need as much room as the entries. */
export function shortList(count: number, shown: 6 | 8 | 10 | 12 | 24): IShortList {
    const isLong = count > shown + 2;
    return { isLong, names: isLong && `is-short shows-${shown}` };
}
