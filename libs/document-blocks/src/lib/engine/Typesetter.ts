// #region Imports

import type { DocumentFontRole, DocumentFontSet } from './DocumentFontSet.js';

// #endregion

/**
 * The look of a text.
 *
 * @public
 */
export interface ITextStyle {
    /**
     * The task of the text.
     *
     * @public
     * @readonly
     */
    readonly role: DocumentFontRole;

    /**
     * The size in pixels.
     *
     * @public
     * @readonly
     */
    readonly size: number;

    /**
     * Line height in pixels.
     *
     * @public
     * @readonly
     */
    readonly leading: number;

    /**
     * The color as `#rrggbb`.
     *
     * @public
     * @readonly
     */
    readonly color: string;

    /**
     * Additional distance between letters.
     *
     * @public
     * @readonly
     */
    readonly spacing?: number;
}

/**
 * Part of a paragraph with its own look; `\n` starts a new line.
 *
 * @public
 */
export interface ITextRun {
    /**
     * The text.
     *
     * @public
     * @readonly
     */
    readonly text: string;

    /**
     * The task of the text.
     *
     * @public
     * @readonly
     */
    readonly role?: DocumentFontRole;

    /**
     * The color as `#rrggbb`.
     *
     * @public
     * @readonly
     */
    readonly color?: string;

    /**
     * Whether the text is struck through.
     *
     * @public
     * @readonly
     */
    readonly isDeleted?: boolean;
}

/**
 * A part of a line with one look.
 *
 * @public
 */
export interface ITextPiece {
    /**
     * The text.
     *
     * @public
     * @readonly
     */
    readonly text: string;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;

    /**
     * The task of the text.
     *
     * @public
     * @readonly
     */
    readonly role: DocumentFontRole;

    /**
     * The color as `#rrggbb`.
     *
     * @public
     * @readonly
     */
    readonly color: string;

    /**
     * Whether the text is struck through.
     *
     * @public
     * @readonly
     */
    readonly isDeleted: boolean;
}

/**
 * One line of a text.
 *
 * @public
 */
export interface ITextLine {
    /**
     * The parts in reading order.
     *
     * @public
     * @readonly
     */
    readonly pieces: ReadonlyArray<ITextPiece>;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;
}

const SOFT_HYPHEN = '\u00AD';
/** A text fitted exactly to the width still counts as fitting after its size was rounded. */
const ROUNDING = 0.01;
/** A word that must be divided prefers these places. */
const DIVISION = /[-/@._]/u;

/**
 * Measures texts and breaks them into lines.
 *
 * @public
 */
export class Typesetter {
    // #region Fields

    private readonly _fonts: DocumentFontSet;

    // #endregion

    // #region Ctor

    /**
     * Takes over the fonts of the document.
     *
     * @public
     * @param fonts - The fonts of the document.
     */
    public constructor(fonts: DocumentFontSet) {
        this._fonts = fonts;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Measures a text on one line.
     *
     * @public
     * @param text - The text.
     * @param style - The look.
     * @returns The width in pixels.
     */
    public width(text: string, style: Pick<ITextStyle, 'role' | 'size' | 'spacing'>): number {
        return this._fonts.width(text, style.role) * style.size + [...text].length * (style.spacing ?? 0);
    }

    /**
     * Distance from the top of a line box to its baseline, like a browser places it.
     *
     * @public
     * @param style - The look.
     * @returns The distance in pixels.
     */
    public baseline(style: ITextStyle): number {
        const ascent = this._fonts.ascent(style.role) * style.size;
        const descent = this._fonts.descent(style.role) * style.size;
        return (style.leading - ascent - descent) / 2 + ascent;
    }

    /**
     * Largest size up to that of the style in which the text fits into one line.
     *
     * @public
     * @param text - The text.
     * @param style - The look.
     * @param width - The width in pixels.
     * @returns The complete look.
     */
    public fit(text: string, style: ITextStyle, width: number): ITextStyle {
        const natural = this.width(text, style);
        if (natural <= width) {
            return style;
        }
        const share = width / natural;
        return {
            ...style,
            size: style.size * share,
            leading: style.leading,
            spacing: (style.spacing ?? 0) * share,
        };
    }

    /**
     * Breaks a text into lines.
     *
     * @public
     * @param runs - The parts of the text.
     * @param style - The look.
     * @param available - The width in pixels.
     * @returns The lines.
     */
    public lines(runs: ReadonlyArray<ITextRun>, style: ITextStyle, available: number): ITextLine[] {
        const width = available + ROUNDING;
        const lines: ITextLine[] = [];
        let pieces: ITextPiece[] = [];
        let used = 0;
        const finish = (): void => {
            const last = pieces.at(-1);
            if (last && /^ +$/u.test(last.text)) {
                pieces.pop();
                used -= last.width;
            }
            lines.push({ pieces: join(pieces), width: used });
            pieces = [];
            used = 0;
        };
        const add = (run: ITextRun, text: string, textWidth: number): void => {
            pieces.push({
                text,
                width: textWidth,
                role: run.role ?? style.role,
                color: run.color ?? style.color,
                isDeleted: run.isDeleted === true,
            });
            used += textWidth;
        };
        for (const run of runs) {
            const look = { ...style, role: run.role ?? style.role };
            for (const token of run.text.replace(/\r\n?/gu, '\n').match(/\n|[ \t]+|[^ \t\n]+/gu) ?? []) {
                if (token === '\n') {
                    finish();
                    continue;
                }
                if (/^[ \t]/u.test(token)) {
                    if (used > 0) {
                        add(run, ' ', this.width(' ', look));
                    }
                    continue;
                }
                const word = token.replaceAll(SOFT_HYPHEN, '');
                const wordWidth = this.width(word, look);
                if (used + wordWidth <= width) {
                    add(run, word, wordWidth);
                    continue;
                }
                if (wordWidth <= width) {
                    finish();
                    add(run, word, wordWidth);
                    continue;
                }
                if (used > 0) {
                    finish();
                }
                const parts = this.divide(token, look, width);
                parts.forEach((part, index) => {
                    add(run, part, this.width(part, look));
                    if (index < parts.length - 1) {
                        finish();
                    }
                });
            }
        }
        finish();
        return lines;
    }

    /** Divides a word that is wider than the line. No character is lost. */
    private divide(word: string, style: ITextStyle, width: number): string[] {
        const parts: string[] = [];
        let rest = word;
        while (rest !== '') {
            const plain = rest.replaceAll(SOFT_HYPHEN, '');
            if (this.width(plain, style) <= width) {
                parts.push(plain);
                break;
            }
            const syllables = rest.split(SOFT_HYPHEN);
            let count = syllables.length - 1;
            while (count > 0 && this.width(`${syllables.slice(0, count).join('')}-`, style) > width) {
                count -= 1;
            }
            if (count > 0) {
                parts.push(`${syllables.slice(0, count).join('')}-`);
                rest = syllables.slice(count).join(SOFT_HYPHEN);
                continue;
            }
            const characters = [...plain];
            let end = 1;
            while (end < characters.length && this.width(characters.slice(0, end + 1).join(''), style) <= width) {
                end += 1;
            }
            let preferred = end;
            while (preferred > 0 && !DIVISION.test(characters[preferred - 1]!)) {
                preferred -= 1;
            }
            const cut = preferred > end / 3 ? preferred : end;
            parts.push(characters.slice(0, cut).join(''));
            rest = characters.slice(cut).join('');
        }
        return parts;
    }

    // #endregion
}

/** Neighboring pieces of the same look are printed as one text, so that a reader copies whole words. */
function join(pieces: ReadonlyArray<ITextPiece>): ITextPiece[] {
    const joined: ITextPiece[] = [];
    for (const piece of pieces) {
        const last = joined.at(-1);
        if (last && last.role === piece.role && last.color === piece.color && last.isDeleted === piece.isDeleted) {
            joined[joined.length - 1] = { ...last, text: last.text + piece.text, width: last.width + piece.width };
        } else {
            joined.push(piece);
        }
    }
    return joined;
}
