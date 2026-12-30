// #region Imports

import type { IMailLine } from '@flamox365/email-model';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import type { EmailTone } from '../paint/IEmailPalette.js';
import { escapeHtml, textToHtml } from './emailHtml.js';

// #endregion

const SHORT_HEADING_LENGTH = 26;
const MEDIUM_HEADING_LENGTH = 60;
/** A longer word does not fit beside the margins of a phone at the regular size. */
const PHONE_WORD_LENGTH = 14;
const PHONE_LONG_WORD_LENGTH = 19;
/** Width of an average bold letter relative to the font size, taken from the widest font on offer. */
const LETTER_WIDTH = 0.6;
const MINIMUM_HEADING_SIZE = 20;
/** The classes of the heading on phones with the font size that `phoneRules` gives them. */
const PHONE_HEADINGS = [
    { className: 'h1', size: 34 },
    { className: 'h1 h1-long', size: 27 },
    { className: 'h1 h1-longest', size: 22 },
] as const;

/** The look of the heading of an email. */
export interface IEmailHeadingLook {
    /** The font size of a short, a medium and a long heading. */
    readonly sizes: readonly [short: number, medium: number, long: number];
    readonly lineHeight: number;
    readonly tone: EmailTone;
    readonly align?: 'left' | 'center';
    /** The width of the column on a computer in pixels. */
    readonly columnWidth: number;
}

/** Font of running text for one element; mail programs do not inherit it reliably. */
export function font({ textFace }: IEmailRenderContext, size: number, lineHeight: number, weight = textFace.weight): string {
    return declare(textFace.stack, size, lineHeight, weight);
}

/** Font of headings with the weight and the letter spacing that suit it. */
export function headingFont({ headingFace }: IEmailRenderContext, size: number, lineHeight: number): string {
    const { stack, weight, trackingAt } = headingFace;
    // Not every mail program knows a letter spacing relative to the font size.
    return `${declare(stack, size, lineHeight, weight)};letter-spacing:${Math.round(size * trackingAt(size) * 10) / 10}px`;
}

/** Heading of the email; a long subject gets a smaller size, and so does a word that is too long for its column. */
export function heading(context: IEmailRenderContext, text: string | null, look: IEmailHeadingLook): string {
    if (text === null) return '';
    const [short, medium, long] = look.sizes;
    const regularSize = text.length <= SHORT_HEADING_LENGTH ? short : text.length <= MEDIUM_HEADING_LENGTH ? medium : long;
    const longestWord = Math.max(...text.split(/\s+/u).map((word) => word.length));
    const fittingSize = Math.floor(look.columnWidth / (longestWord * LETTER_WIDTH));
    const size = Math.min(regularSize, Math.max(MINIMUM_HEADING_SIZE, fittingSize));
    const css = `margin:0;${headingFont(context, size, Math.round(size * look.lineHeight))};text-align:${look.align ?? 'left'};overflow-wrap:break-word;word-break:break-word`;
    const isShortOnPhones = text.length <= MEDIUM_HEADING_LENGTH && longestWord <= PHONE_WORD_LENGTH;
    const firstStep = longestWord > PHONE_LONG_WORD_LENGTH ? 2 : isShortOnPhones ? 0 : 1;
    // A heading never gets larger on a phone than on a computer.
    const className = PHONE_HEADINGS.slice(firstStep).find((step) => step.size <= size)?.className ?? '';
    return `<h1${context.paint.attributes({ text: look.tone }, css, className)}>${textToHtml(text)}</h1>`;
}

/** Label and value stay separate elements, so a mail program never extends the link to the label. */
export function linkedLine(context: IEmailRenderContext, line: IMailLine, tone: EmailTone): string {
    const plain = (text: string): string => {
        const content = text.trim();
        return content === '' ? '' : `<span style="text-decoration:none">${escapeHtml(content)}</span>`;
    };
    const value =
        line.url === ''
            ? `<span>${escapeHtml(line.value)}</span>`
            : `<a href="${escapeHtml(line.url)}" rel="noopener noreferrer"${context.paint.attributes({ text: tone }, 'text-decoration:underline;word-break:break-word')}>${escapeHtml(line.value)}</a>`;
    const labelGap = /\s$/u.test(line.label) ? ' ' : '';
    const suffixGap = /^\s/u.test(line.suffix) ? ' ' : '';
    return `${plain(line.label)}${labelGap}${value}${suffixGap}${plain(line.suffix)}`;
}

function declare(stack: string, size: number, lineHeight: number, weight: number): string {
    return `font-family:${stack};font-size:${size}px;line-height:${lineHeight}px;font-weight:${weight};mso-line-height-rule:exactly`;
}
