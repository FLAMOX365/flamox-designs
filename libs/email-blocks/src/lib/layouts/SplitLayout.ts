// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { columns, frame, row, stack } from '../html/emailHtml.js';
import { areaSection, section } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import { verticalPadding } from '../html/verticalPadding.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

/** Head in two halves: headline on the main color, beside it the picture or the second color. Fine lines instead of cards. */
export const SplitLayout: IEmailLayout = {
    surfaces: { ground: 'background', card: 'background', panel: 'sunken', tint: 'sunken', line: 'border' },
    text: {
        size: 17,
        lineHeight: 28,
        strongWeight: 700,
        facts: 'ROWS',
        radius: 14,
        buttonRadius: 8,
        isButtonWide: false,
        align: 'left',
        hasItalicLabels: false,
    },
    area: {
        width: 640,
        surface: 'LINE',
        radius: 0,
        padding: '30px 0px',
        gap: 0,
        spaceAbove: 36,
        headingSize: 25,
        textSize: 17,
        align: 'left',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context, hasPicture } = parts;
        const title = heading(context, parts.heading, {
            sizes: hasPicture ? [36, 34, 27] : [52, 42, 32],
            lineHeight: 1.14,
            tone: 'onBrand',
            columnWidth: hasPicture ? 252 : 476,
        });
        const half = context.paint.attributes({ fill: 'brand' }, `padding:${verticalPadding(context, '34px')}`, 'stack px');
        const panel = (width: string, gap: number): string =>
            `<td${width} valign="top"${half}>${stack([parts.logo(150, 'brand'), title], context.space(gap))}</td>`;
        // Below a picture that is lower than the text the main color goes on, so both halves end on one line.
        const beside = context.paint.attributes({ fill: 'brand' }, 'width:50%;font-size:0;line-height:0', 'stack');
        const header = hasPicture
            ? columns(`<tr>${panel(' width="50%"', 32)}<td width="50%" valign="top"${beside}>${parts.picture(320, 340)}</td></tr>`)
            : columns(
                  `<tr>${panel('', 64)}<td width="96"${context.paint.attributes({ fill: 'second' }, 'width:96px;font-size:0;line-height:0', 'stack')}><div style="height:16px;font-size:0;line-height:16px">&nbsp;</div></td></tr>`,
              );
        const message = row(renderBlocks(parts.blocks, context), ` style="padding:${context.space(40)}px 0 0"`);
        return section(context, frame(640, row(header) + message), {}, '32px 24px 0px') + areaSection(parts);
    },
};
