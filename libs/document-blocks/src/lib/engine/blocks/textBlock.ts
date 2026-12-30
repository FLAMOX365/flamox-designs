// #region Imports

import type { DocumentCanvas } from '../DocumentCanvas.js';
import type { ITextLine, ITextRun, ITextStyle, Typesetter } from '../Typesetter.js';
import type { IBlockLayout, IDocumentBlock } from './IDocumentBlock.js';

// #endregion

/**
 * How a text uses its width.
 *
 * @public
 */
export interface ITextOptions {
    /**
     * The alignment.
     *
     * @public
     * @readonly
     */
    readonly align?: 'left' | 'center' | 'right';

    /**
     * Makes the lines about equally long.
     *
     * @public
     * @readonly
     */
    readonly isBalanced?: boolean;

    /**
     * Prints one line and makes the text smaller when it does not fit.
     *
     * @public
     * @readonly
     */
    readonly isFitted?: boolean;

    /**
     * Smallest share of the size for a fitted text; a longer one wraps at that size.
     *
     * @public
     * @readonly
     */
    readonly minimumFit?: number;

    /**
     * Makes the text smaller until its longest word fits into one line, down to `minimumFit`.
     *
     * @public
     * @readonly
     */
    readonly keepsWords?: boolean;

    /**
     * Whether the text stays on the page of the next block.
     *
     * @public
     * @readonly
     */
    readonly keepsWithNext?: boolean;
}

const BALANCE_STEPS = 7;
/** A paragraph never leaves a single line behind. */
const MINIMUM_LINES = 2;

/**
 * Creates a text.
 *
 * @public
 * @param type - Measures the texts.
 * @param content - The text.
 * @param style - The look.
 * @param options - Further properties.
 * @returns The block.
 */
export function textBlock(type: Typesetter, content: string | ReadonlyArray<ITextRun>, style: ITextStyle, options: ITextOptions = {}): IDocumentBlock {
    const runs = typeof content === 'string' ? [{ text: content }] : content;
    return {
        ...(options.keepsWithNext === true ? { keepsWithNext: true } : {}),
        layout: (width) => {
            if (options.isFitted === true) {
                const text = runs.map((run) => run.text).join('');
                const fitted = type.fit(text, style, width);
                const minimum = style.size * (options.minimumFit ?? 0);
                if (fitted.size < minimum) {
                    const smallest = { ...style, size: minimum };
                    return linesLayout(type, type.lines(runs, smallest, width), smallest, width, options);
                }
                return linesLayout(type, type.lines(runs, fitted, Number.POSITIVE_INFINITY), fitted, width, options);
            }
            const own = options.keepsWords === true ? fitWords(type, runs, style, width, options.minimumFit) : style;
            let lines = type.lines(runs, own, width);
            if (options.isBalanced === true && lines.length > 1 && lines.length < 6) {
                lines = balance(type, runs, own, width, lines);
            }
            return linesLayout(type, lines, own, width, options);
        },
    };
}

function fitWords(type: Typesetter, runs: ReadonlyArray<ITextRun>, style: ITextStyle, width: number, minimumFit = 0): ITextStyle {
    const fitted = runs
        .flatMap((run) => run.text.split(/\s+/u))
        .map((word) => type.fit(word, style, width))
        .reduce((smallest, own) => (own.size < smallest.size ? own : smallest), style);
    return { ...fitted, size: Math.max(fitted.size, style.size * minimumFit) };
}

function balance(type: Typesetter, runs: ReadonlyArray<ITextRun>, style: ITextStyle, width: number, lines: ITextLine[]): ITextLine[] {
    let best = lines;
    let low = width / 2;
    let high = width;
    for (let step = 0; step < BALANCE_STEPS; step += 1) {
        const middle = (low + high) / 2;
        const candidate = type.lines(runs, style, middle);
        if (candidate.length <= lines.length) {
            best = candidate;
            high = middle;
        } else {
            low = middle;
        }
    }
    return best;
}

function linesLayout(type: Typesetter, lines: ReadonlyArray<ITextLine>, style: ITextStyle, width: number, options: ITextOptions): IBlockLayout {
    const baseline = type.baseline(style);
    return {
        height: lines.length * style.leading,
        baseline,
        paint: (canvas, x, y) =>
            lines.forEach((line, index) => {
                const room = width - line.width;
                const start = options.align === 'right' ? x + room : options.align === 'center' ? x + room / 2 : x;
                paintLine(canvas, line, style, start, y + index * style.leading + baseline);
            }),
        split: (available) => {
            const count = Math.min(Math.floor(available / style.leading), lines.length - MINIMUM_LINES);
            return count < MINIMUM_LINES
                ? null
                : [linesLayout(type, lines.slice(0, count), style, width, options), linesLayout(type, lines.slice(count), style, width, options)];
        },
    };
}

function paintLine(canvas: DocumentCanvas, line: ITextLine, style: ITextStyle, start: number, baseline: number): void {
    let x = start;
    for (const piece of line.pieces) {
        canvas.text(piece.text, {
            x,
            baseline,
            role: piece.role,
            size: style.size,
            color: piece.color,
            ...(style.spacing === undefined ? {} : { spacing: style.spacing }),
        });
        if (piece.isDeleted) {
            canvas.rect(x, baseline - style.size * 0.3, piece.width, 1, piece.color);
        }
        x += piece.width;
    }
}
