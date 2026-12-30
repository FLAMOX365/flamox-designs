// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { columns, frame, row, shrinkTable, stack } from '../html/emailHtml.js';
import { section } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

/** Headline on the left, picture on the right; below the message the areas alternate between a tinted and a plain ground. */
export const ClassicLayout: IEmailLayout = {
    surfaces: { ground: 'background', card: 'background', panel: 'sunken', tint: 'sunken', line: 'border' },
    text: {
        size: 17,
        lineHeight: 28,
        strongWeight: 700,
        facts: 'BOX',
        radius: 9,
        buttonRadius: 6,
        isButtonWide: false,
        align: 'left',
        hasItalicLabels: false,
    },
    area: {
        width: 640,
        surface: 'PLAIN',
        radius: 0,
        padding: '36px 0px',
        gap: 0,
        spaceAbove: 0,
        headingSize: 25,
        textSize: 17,
        align: 'left',
        hasQuoteLine: true,
    },
    render: (parts) => {
        const { context, hasPicture } = parts;
        const headline = heading(context, parts.heading, {
            sizes: hasPicture ? [40, 34, 27] : [52, 42, 32],
            lineHeight: 1.16,
            tone: 'title',
            columnWidth: hasPicture ? 304 : 640,
        });
        // The website opens its headline with the same short line in the second color.
        const line = shrinkTable(
            row('&nbsp;', ` height="2"${context.paint.attributes({ fill: 'second' }, 'width:27px;height:2px;font-size:0;line-height:0')}`),
        );
        const title = headline === '' ? '' : stack([line, headline], context.space(16));
        const header = hasPicture
            ? columns(
                  `<tr><td class="stack" width="304" valign="middle" style="width:304px">${title}</td><td class="gap" width="32" style="width:32px;font-size:0">&nbsp;</td><td class="stack" width="304" valign="middle" style="width:304px;font-size:0;line-height:0">${parts.picture(304, 230, `border-radius:${context.round(11)}px`)}</td></tr>`,
              )
            : title;
        return [
            section(context, frame(640, row(stack([parts.logo(160, 'panel'), header], context.space(36)))), { fill: 'panel' }, '32px 24px 44px'),
            section(context, frame(640, row(renderBlocks(parts.blocks, context))), {}, '40px 24px 44px'),
            ...parts.areas.map((area, index) =>
                section(context, frame(context.area.width, row(area)), { fill: index % 2 === 0 ? 'panel' : 'ground' }, '0px 24px'),
            ),
        ].join('');
    },
};
