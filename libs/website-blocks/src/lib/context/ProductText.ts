// #region Imports

import { isHeading, withoutBullet, type TextPart } from './textParts.js';

// #endregion

/** A shorter description stands completely beside the picture. */
const maximumShortText = 500;
const maximumIntroduction = 340;
/** About as many lines as the closed description shows. */
const maximumOpenLines = 18;
const lettersPerLine = 90;

/**
 * Divides the description of an article, which arrives as plain text, into a short introduction and the parts below it.
 *
 * @remarks Empty lines separate the blocks. A short line without a final mark is a heading, lines below each other are a list.
 */
export class ProductText {
    // #region Fields

    /** The beginning, which stands beside the picture above the price. */
    public readonly introduction: string;
    /** Everything that follows. It is empty when the introduction already says it all. */
    public readonly parts: readonly TextPart[];

    // #endregion

    // #region Ctor

    constructor(description: string, language: string) {
        const text = description.replace(/\r\n?/gu, '\n').trim();
        const parts = text.length > maximumShortText ? readParts(text) : [];
        const [first, ...others] = parts;
        if (first?.kind !== 'paragraph') {
            this.introduction = parts.length > 0 ? '' : text;
            this.parts = parts;
            return;
        }
        const [beginning, rest] = divide(first.lines.join(' '), language);
        this.introduction = beginning;
        this.parts = rest ? [{ kind: 'paragraph', lines: [rest] }, ...others] : others;
    }

    // #endregion

    // #region Properties

    /** Tells whether the parts need so much room that the page shows only their beginning at first. */
    public get isLong(): boolean {
        const texts = (part: TextPart) => (part.kind === 'list' ? part.items : part.kind === 'heading' ? [part.text] : part.lines);
        const lines = (part: TextPart) => texts(part).reduce((sum, text) => sum + Math.ceil(text.length / lettersPerLine), 1);
        return this.parts.reduce((sum, part) => sum + lines(part), 0) > maximumOpenLines;
    }

    // #endregion
}

function readParts(text: string): readonly TextPart[] {
    const blocks = text
        .split(/\n[^\S\n]*\n/u)
        .map((block) => block.split('\n').flatMap((line) => withoutBullet(line) || []))
        .filter((lines) => lines.length > 0);
    return blocks.flatMap((lines, index) => readBlock(lines, index < blocks.length - 1));
}

function readBlock([first = '', ...rest]: readonly string[], hasMore: boolean): readonly TextPart[] {
    if (rest.length === 0) return [hasMore && isHeading(first) ? { kind: 'heading', text: first } : { kind: 'paragraph', lines: [first] }];
    if (first.endsWith(':')) return [{ kind: 'paragraph', lines: [first] }, readLines(rest)];
    return isHeading(first) ? [{ kind: 'heading', text: first }, readLines(rest)] : [readLines([first, ...rest])];
}

function readLines(lines: readonly string[]): TextPart {
    const [only] = lines;
    return only !== undefined && lines.length === 1 ? { kind: 'paragraph', lines: [only] } : { kind: 'list', items: lines };
}

/** Takes as many whole sentences as the introduction has room for, but at least the first one. */
function divide(text: string, language: string): readonly [beginning: string, rest: string] {
    if (text.length <= maximumIntroduction) return [text, ''];
    let end = 0;
    for (const { index, segment } of new Intl.Segmenter(language, { granularity: 'sentence' }).segment(text)) {
        const next = index + segment.length;
        // An abbreviation such as `z. B.` does not end a sentence.
        if (!/[\p{L}\p{N}%)]{3,}[.!?]["“”»)]*\s*$/u.test(segment)) continue;
        if (end > 0 && next > maximumIntroduction) break;
        end = next;
    }
    return end === 0 ? [text, ''] : [text.slice(0, end).trim(), text.slice(end).trim()];
}
