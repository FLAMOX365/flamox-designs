// #region Imports

import { paragraphs } from './formatting.js';

// #endregion

/** A part of a text that somebody wrote without any formatting. */
export type TextPart =
    | { readonly kind: 'heading'; readonly text: string }
    | { readonly kind: 'paragraph'; readonly lines: readonly string[] }
    | { readonly kind: 'list'; readonly items: readonly string[] };

const maximumHeading = 80;
const bullet = /^\s*[-–•*]\s+/u;
const endsSentence = /[.!?…]["“”»)]*$/u;

/** Tells whether a line reads like a heading. A value such as `Höhe: 120 cm` does not. */
export function isHeading(line: string): boolean {
    return line.length <= maximumHeading && !endsSentence.test(line) && !/[:;,]/u.test(line);
}

/** Takes the mark of a list item away. */
export function withoutBullet(line: string): string {
    return line.replace(bullet, '').trim();
}

/**
 * Finds headings and lists in a plain text, so the page shows what the author meant.
 *
 * @remarks Empty lines separate the blocks. A single short line above another block is a heading, lines with a dash or a dot are a list.
 */
export function readTextParts(text: string): readonly TextPart[] {
    const blocks = paragraphs(text.replace(/\r\n?/gu, '\n'));
    return blocks.flatMap((lines, index) => {
        const [first = ''] = lines;
        if (lines.length === 1 && index < blocks.length - 1 && !bullet.test(first) && isHeading(first.trim())) return [{ kind: 'heading', text: first.trim() }];
        return readLines(lines);
    });
}

/** Lines with a mark next to each other are one list, all others stay lines of a paragraph. */
function readLines(lines: readonly string[]): readonly TextPart[] {
    const parts: TextPart[] = [];
    let start = 0;
    for (let end = 1; end <= lines.length; end++) {
        const isList = bullet.test(lines[start] ?? '');
        if (end < lines.length && bullet.test(lines[end] ?? '') === isList) continue;
        const group = lines.slice(start, end);
        parts.push(isList ? { kind: 'list', items: group.map(withoutBullet) } : { kind: 'paragraph', lines: group });
        start = end;
    }
    return parts;
}
