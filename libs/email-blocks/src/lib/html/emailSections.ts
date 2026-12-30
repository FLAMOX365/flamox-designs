// #region Imports

import type { MailBlock } from '@flamox365/email-model';
import type { IEmailLayoutParts } from '../models/IEmailLayout.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import type { IEmailTones } from '../paint/IEmailTones.js';
import { frame, row, stack } from './emailHtml.js';
import { verticalPadding } from './verticalPadding.js';

// #endregion

/** Covers the hairline that magnified views show between two touching surfaces of the same color as the text. */
export const SEAMLESS = 'box-shadow:0 1px 0';

/** Full-width band of the email with its content centered in it. The chosen spacing applies to its padding. */
export function section(context: IEmailRenderContext, content: string, tones: IEmailTones = {}, padding = '0px 12px', css = ''): string {
    return `<tr><td align="center"${context.paint.attributes(tones, `padding:${verticalPadding(context, padding)}${css === '' ? '' : `;${css}`}`, 'gutter')}>${content}</td></tr>`;
}

/** Cell with side padding that shrinks on phones. */
export function paddedRow(context: IEmailRenderContext, content: string, padding: string): string {
    return `<tr><td${context.paint.attributes({}, `padding:${verticalPadding(context, padding)}`, 'px')}>${content}</td></tr>`;
}

/** The areas below the message, centered with their own width. */
export function areaSection({ context, areas }: IEmailLayoutParts): string {
    const { width, gap, spaceAbove } = context.area;
    return areas.length === 0
        ? ''
        : section(context, frame(width, row(stack(areas, context.space(gap)), ` style="padding:${context.space(spaceAbove)}px 0 0"`)));
}

/** Splits the message at the signature, for designs that place the closing apart from the card. */
export function splitAtSignature(blocks: ReadonlyArray<MailBlock>): {
    readonly body: ReadonlyArray<MailBlock>;
    readonly closing: ReadonlyArray<MailBlock>;
} {
    const index = blocks.findIndex((block) => block.kind === 'SIGNATURE');
    return index < 0 ? { body: blocks, closing: [] } : { body: blocks.slice(0, index), closing: blocks.slice(index) };
}
