// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { columns, frame, row } from '../html/emailHtml.js';
import { areaSection, section } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

/** A low, set-off head with the headline on the left and the picture on the right, then the message with facts, products and areas in framed cards. */
export const ArticleLayout: IEmailLayout = {
    surfaces: { ground: 'background', card: 'surface', panel: 'surface', tint: 'sunken', line: 'border' },
    text: {
        size: 16,
        lineHeight: 26,
        strongWeight: 700,
        facts: 'FRAMED',
        radius: 14,
        buttonRadius: 8,
        isButtonWide: false,
        align: 'left',
        hasItalicLabels: false,
    },
    area: {
        width: 640,
        surface: 'FRAMED',
        radius: 14,
        padding: '26px 28px',
        gap: 14,
        spaceAbove: 32,
        headingSize: 21,
        textSize: 16,
        align: 'left',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context, hasPicture } = parts;
        const title = heading(context, parts.heading, {
            sizes: hasPicture ? [38, 32, 26] : [44, 36, 28],
            lineHeight: 1.12,
            tone: 'title',
            columnWidth: hasPicture ? 304 : 640,
        });
        const head = hasPicture
            ? columns(
                  `<tr><td class="stack" width="304" valign="middle" style="width:304px">${title}</td><td class="gap" width="32" style="width:32px;font-size:0">&nbsp;</td><td class="stack" width="304" valign="middle" style="width:304px;font-size:0;line-height:0">${parts.picture(304, 190, `border-radius:${context.round(14)}px`)}</td></tr>`,
              )
            : title;
        return [
            section(context, frame(640, row(parts.logo(130, 'card'))), { fill: 'card', border: 'line' }, '16px 24px', 'border-bottom:1px solid'),
            head === '' ? '' : section(context, frame(640, row(head)), { fill: 'tint' }, '32px 24px'),
            section(context, frame(640, row(renderBlocks(parts.blocks, context, 20))), {}, '32px 24px 0px'),
            areaSection(parts),
        ].join('');
    },
};
