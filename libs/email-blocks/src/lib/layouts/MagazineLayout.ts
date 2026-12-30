// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { frame, row, stack } from '../html/emailHtml.js';
import { areaSection, section } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import { verticalPadding } from '../html/verticalPadding.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

/** Editorial page: a wide picture with straight edges, below it a very large headline, strong lines instead of cards. */
export const MagazineLayout: IEmailLayout = {
    surfaces: { ground: 'background', card: 'background', panel: 'background', tint: 'sunken', line: 'strong' },
    text: {
        size: 19,
        lineHeight: 31,
        strongWeight: 500,
        facts: 'ROWS',
        radius: 8,
        buttonRadius: 8,
        isButtonWide: false,
        align: 'left',
        hasItalicLabels: true,
    },
    area: {
        width: 640,
        surface: 'LINE',
        radius: 0,
        padding: '32px 0px',
        gap: 0,
        spaceAbove: 36,
        headingSize: 32,
        textSize: 17,
        align: 'left',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context } = parts;
        const title = heading(context, parts.heading, {
            sizes: [84, 64, 46],
            lineHeight: 1.02,
            tone: 'title',
            columnWidth: 640,
        });
        const header = stack([parts.picture(640, 330), title], context.space(20));
        const page = [
            row(parts.logo(180, 'ground'), context.paint.attributes({ border: 'line' }, `border-bottom:1px solid;padding:0 0 ${context.space(20)}px`)),
            header === ''
                ? ''
                : row(header, context.paint.attributes({ border: 'line' }, `border-bottom:1px solid;padding:${verticalPadding(context, '24px 0px 32px')}`)),
            row(renderBlocks(parts.blocks, context), ` style="padding:${context.space(32)}px 0 0"`),
        ].join('');
        return section(context, frame(640, page), {}, '40px 24px 0px') + areaSection(parts);
    },
};
