// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { frame, row, stack, table } from '../html/emailHtml.js';
import { areaSection, section } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

/** One narrow column without a card: centered headline, below it a wide picture with strongly rounded corners and a lot of white space. */
export const FocusLayout: IEmailLayout = {
    surfaces: { ground: 'background', card: 'background', panel: 'sunken', tint: 'sunken', line: 'border' },
    text: {
        size: 18,
        lineHeight: 31,
        strongWeight: 600,
        facts: 'CENTERED',
        radius: 14,
        buttonRadius: 8,
        isButtonWide: false,
        align: 'center',
        hasItalicLabels: false,
    },
    area: {
        width: 520,
        surface: 'LINE',
        radius: 0,
        padding: '40px 0px',
        gap: 0,
        spaceAbove: 56,
        headingSize: 24,
        textSize: 17,
        align: 'center',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context } = parts;
        const picture = parts.picture(520, 260, `border-radius:${context.round(22)}px`);
        const title = heading(context, parts.heading, {
            sizes: [46, 38, 30],
            lineHeight: 1.18,
            tone: 'title',
            align: 'center',
            columnWidth: 520,
        });
        const letter = stack([parts.logo(150, 'ground'), title, picture, table(row(renderBlocks(parts.blocks, context, 26)))], context.space(48));
        return section(context, frame(520, row(letter)), {}, '64px 24px 0px') + areaSection(parts);
    },
};
