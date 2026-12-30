// #region Imports

import type { MailBlock, MailBlockKind, MailBlockOf } from '@flamox365/email-model';
import { FACT_RENDERERS } from '../facts/factRenderers.js';
import { escapeHtml, row, shrinkTable, stack, table, textToHtml } from '../html/emailHtml.js';
import { font, headingFont, linkedLine } from '../html/emailText.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import { renderDynamicContent } from './renderDynamicContent.js';

// #endregion

type BlockRenderers = {
    readonly [TKind in MailBlockKind]: (block: MailBlockOf<TKind>, context: IEmailRenderContext) => string;
};

function paragraph(html: string, context: IEmailRenderContext): string {
    const { size, lineHeight } = context.text;
    return `<p${context.paint.attributes({ text: 'text' }, `margin:0;${font(context, size, lineHeight)};text-align:left`)}>${html}</p>`;
}

/** One renderer per content element. Adding an element means one more entry here and one in the text part. */
const BLOCK_RENDERERS: BlockRenderers = {
    HEADING: (block, context) => {
        const { size, lineHeight } = context.text;
        const css = `margin:0;padding-top:10px;${headingFont(context, size + 7, lineHeight + 5)};text-align:left`;
        return `<h2${context.paint.attributes({ text: 'title' }, css)}>${textToHtml(block.text)}</h2>`;
    },
    PARAGRAPH: (block, context) => paragraph(textToHtml(block.text), context),
    NOTICE: (block, context) => {
        const { size, lineHeight, radius } = context.text;
        const css = `border-radius:${context.round(radius)}px;padding:18px 22px;${font(context, size - 1, lineHeight - 2)};text-align:left`;
        return table(row(textToHtml(block.text), context.paint.attributes({ text: 'text', fill: 'tint' }, css)));
    },
    // A code directly follows its label, so nobody has to search for it across the width of the message.
    CODE: ({ fact }, context) => paragraph(`<strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}`, context),
    FACTS: ({ facts }, context) => (facts.length === 0 ? '' : FACT_RENDERERS[context.text.facts](facts, context)),
    BUTTON: (block, context) => {
        const { buttonRadius, isButtonWide, strongWeight, align } = context.text;
        const radius = context.round(buttonRadius);
        const css = `display:block;padding:18px 30px;border-radius:${radius}px;${font(context, 17, 24, strongWeight)};text-align:center;text-decoration:none`;
        const cell = row(
            `<a href="${escapeHtml(block.url)}"${context.paint.attributes({ text: 'onBrand' }, css)}>${escapeHtml(block.label)}</a>`,
            ` align="center"${context.paint.attributes({ fill: 'brand' }, `border-radius:${radius}px;mso-padding-alt:18px 30px`)}`,
        );
        return isButtonWide ? table(cell) : shrinkTable(cell, align);
    },
    LINK: (block, context) => paragraph(linkedLine(context, block.line, 'link'), context),
    LIST: (block, context) => {
        const { size, lineHeight } = context.text;
        const cell = context.paint.attributes({ text: 'text' }, `padding:0 0 6px;${font(context, size, lineHeight)};text-align:left`);
        return table(
            block.items
                .map(
                    (item, index) =>
                        `<tr><td width="30" valign="top"${cell}>${block.ordered ? `${index + 1}.` : '•'}</td><td valign="top"${cell}>${textToHtml(item)}</td></tr>`,
                )
                .join(''),
        );
    },
    DIVIDER: (_block, context) => table(row('&nbsp;', context.paint.attributes({ border: 'line' }, 'border-top:1px solid;font-size:0;line-height:0'))),
    SPACER: (block) => `<div aria-hidden="true" style="height:${block.height}px;font-size:0;line-height:${block.height}px">&nbsp;</div>`,
    SIGNATURE: (block, context) => {
        const { size, lineHeight, align } = context.text;
        const text = context.paint.attributes({ text: 'text' }, `margin:0;padding-top:10px;${font(context, size, lineHeight)};text-align:${align}`);
        const lines = context.paint.attributes({ text: 'mute' }, `margin:0;${font(context, 14, 23)};text-align:${align}`);
        return stack(
            [
                block.text === '' ? '' : `<p${text}>${textToHtml(block.text)}</p>`,
                block.lines.length === 0 ? '' : `<p${lines}>${block.lines.map((line) => linkedLine(context, line, 'mute')).join('<br>')}</p>`,
            ],
            16,
        );
    },
    FOOTNOTE: (block, context) =>
        `<p${context.paint.attributes({ text: 'text' }, `margin:0;${font(context, 15, 24)};text-align:${context.text.align}`)}>${textToHtml(block.text)}</p>`,
    DYNAMIC_CONTENT: (block, context) => renderDynamicContent(block.html, context),
};

/** Renders one content element in the look of the design. */
export function renderBlock(block: MailBlock, context: IEmailRenderContext): string {
    const render = BLOCK_RENDERERS[block.kind] as (value: MailBlock, target: IEmailRenderContext) => string;
    return render(block, context);
}

/** Renders content elements below each other. The chosen spacing applies to the gap. */
export function renderBlocks(blocks: ReadonlyArray<MailBlock>, context: IEmailRenderContext, gap = 24): string {
    return stack(
        blocks.map((block) => renderBlock(block, context)),
        context.space(gap),
    );
}
