// #region Imports

import type { MailBlock } from '@flamox365/email-model';
import { renderBlock, renderBlocks } from '../blocks/blockRenderers.js';
import { frame, row, stack, table } from '../html/emailHtml.js';
import { areaSection, paddedRow, section, splitAtSignature } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import { verticalPadding } from '../html/verticalPadding.js';
import type { IEmailLayout, IEmailLayoutParts } from '../models/IEmailLayout.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';

// #endregion

function tile(context: IEmailRenderContext, content: string): string {
    const css = `border-collapse:separate;width:100%;border:1px solid;border-radius:${context.round(context.text.radius)}px`;
    return content === '' ? '' : table(paddedRow(context, content, '22px 26px'), context.paint.attributes({ fill: 'card', border: 'line' }, css));
}

/** Headline on the left, picture on the right and a strong line in the main color below both. */
function headTile({ context, heading: text, hasPicture, picture }: IEmailLayoutParts): string {
    const title = heading(context, text, {
        sizes: hasPicture ? [30, 26, 22] : [32, 28, 24],
        lineHeight: 1.15,
        tone: 'title',
        columnWidth: hasPicture ? 348 : 586,
    });
    if (title === '' && !hasPicture) return '';
    const radius = context.round(context.text.radius);
    const words = `<td${context.paint.attributes({}, `padding:${verticalPadding(context, '24px 26px')}`, 'stack px')} valign="middle">${title}</td>`;
    const image = hasPicture
        ? `<td class="stack edge" width="240" valign="middle" style="width:240px;font-size:0;line-height:0">${picture(240, 180, `border-radius:0 ${radius}px 0 0`)}</td>`
        : '';
    const box = context.paint.attributes(
        { fill: 'card', border: 'line' },
        `border-collapse:separate;width:100%;border:1px solid;border-bottom:0;border-radius:${radius}px ${radius}px 0 0`,
        'cols',
    );
    const line = context.paint.attributes({ fill: 'brand' }, `height:4px;font-size:0;line-height:4px;border-radius:0 0 ${radius}px ${radius}px`);
    return table(row(table(`<tr>${words}${image}</tr>`, box)) + row('&nbsp;', ` height="4"${line}`));
}

/** Text shares a tile until facts or a button, which stand on their own, interrupt it. */
function tilesOf(blocks: ReadonlyArray<MailBlock>, context: IEmailRenderContext): ReadonlyArray<string> {
    const tiles: string[] = [];
    let texts: MailBlock[] = [];
    const flush = (): void => {
        tiles.push(tile(context, renderBlocks(texts, context, 16)));
        texts = [];
    };
    for (const block of blocks) {
        if (block.kind === 'FACTS' || block.kind === 'BUTTON') {
            flush();
            tiles.push(renderBlock(block, context));
        } else {
            texts.push(block);
        }
    }
    flush();
    return tiles;
}

/** A narrow head, below it a tile with headline and picture above a line in the main color, then every part of the message on its own tile. */
export const CompactLayout: IEmailLayout = {
    surfaces: { ground: 'sunken', card: 'surface', panel: 'surface', tint: 'sunken', line: 'border' },
    text: {
        size: 15,
        lineHeight: 24,
        strongWeight: 700,
        facts: 'TILES',
        radius: 14,
        buttonRadius: 8,
        isButtonWide: true,
        align: 'left',
        hasItalicLabels: false,
    },
    area: {
        width: 640,
        surface: 'FRAMED',
        radius: 14,
        padding: '22px 26px',
        gap: 10,
        spaceAbove: 10,
        headingSize: 18,
        textSize: 15,
        align: 'left',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context } = parts;
        const { body, closing } = splitAtSignature(parts.blocks);
        const tiles = [headTile(parts), ...tilesOf(body, context), tile(context, renderBlocks(closing, context, 16))];
        return [
            section(
                context,
                frame(640, paddedRow(context, parts.logo(120, 'card'), '14px 26px')),
                { fill: 'card', border: 'line' },
                '0px 12px',
                'border-bottom:1px solid',
            ),
            section(context, frame(640, row(stack(tiles, context.space(10)))), {}, '10px 12px 0px'),
            areaSection(parts),
        ].join('');
    },
};
