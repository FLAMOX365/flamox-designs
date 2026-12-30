// #region Imports

import { renderBlocks } from '../blocks/blockRenderers.js';
import { frame, row, stack, table } from '../html/emailHtml.js';
import { areaSection, paddedRow, SEAMLESS, section, splitAtSignature } from '../html/emailSections.js';
import { heading } from '../html/emailText.js';
import type { IEmailLayout } from '../models/IEmailLayout.js';

// #endregion

const CARD_OVERLAP = 44;

/** Picture and headline on a dark stage, without a picture on the main color; the message lies on a card that reaches up into it. Mail programs show no text on a picture, so the headline stands below. */
export const StageLayout: IEmailLayout = {
    surfaces: { ground: 'sunken', card: 'surface', panel: 'surface', tint: 'sunken', line: 'border' },
    text: {
        size: 17,
        lineHeight: 28,
        strongWeight: 700,
        facts: 'GRID',
        radius: 14,
        buttonRadius: 8,
        isButtonWide: true,
        align: 'left',
        hasItalicLabels: false,
    },
    area: {
        width: 640,
        surface: 'FILLED',
        radius: 14,
        padding: '34px 44px',
        gap: 14,
        spaceAbove: 36,
        headingSize: 25,
        textSize: 17,
        align: 'left',
        hasQuoteLine: false,
    },
    render: (parts) => {
        const { context, hasPicture } = parts;
        const stage = hasPicture ? 'night' : 'brand';
        const radius = context.round(14);
        const overlap = context.space(CARD_OVERLAP);
        const { body, closing } = splitAtSignature(parts.blocks);
        const title = heading(context, parts.heading, {
            sizes: [64, 50, 36],
            lineHeight: 1.08,
            tone: hasPicture ? 'onNight' : 'onBrand',
            columnWidth: 640,
        });
        // The upper edge of the card is part of the colored band, so the overlap needs no negative margin.
        const cardTop = table(
            row('&nbsp;', ` height="${overlap}" style="height:${overlap}px;font-size:0;line-height:0"`),
            context.paint.attributes(
                { text: 'card', fill: 'card' },
                `border-collapse:separate;width:100%;border-radius:${radius}px ${radius}px 0 0;${SEAMLESS}`,
            ),
        );
        const cardBody = table(
            paddedRow(context, renderBlocks(body, context), '0px 44px 44px'),
            context.paint.attributes({ fill: 'card' }, `border-collapse:separate;width:100%;border-radius:0 0 ${radius}px ${radius}px`),
        );
        const header = stack([parts.logo(170, stage), parts.picture(640, 340), title], context.space(hasPicture ? 28 : 48));
        return [
            section(
                context,
                frame(640, paddedRow(context, header, '0px 0px 40px') + row(cardTop)),
                { fill: stage },
                hasPicture ? '28px 12px 0px' : '40px 12px 0px',
            ),
            section(context, frame(640, row(cardBody) + (closing.length === 0 ? '' : paddedRow(context, renderBlocks(closing, context), '36px 44px 0px')))),
            areaSection(parts),
        ].join('');
    },
};
