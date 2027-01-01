/** An abbreviation such as `z. B.` does not end a sentence. */
const endsSentence = /(?:[\p{L}\p{N}%)]{3,}|€)[.!?]["“”»)]*\s*$/u;

/** Divides a text into its sentences. Each one keeps the space behind it, so together they are the text again. */
export function sentences(text: string, language: string): readonly string[] {
    const complete: string[] = [];
    let open = '';
    for (const { segment } of new Intl.Segmenter(language, { granularity: 'sentence' }).segment(text)) {
        open += segment;
        if (!endsSentence.test(segment)) continue;
        complete.push(open);
        open = '';
    }
    return open ? [...complete, open] : complete;
}
