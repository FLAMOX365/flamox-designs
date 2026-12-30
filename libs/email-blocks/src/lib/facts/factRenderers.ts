// #region Imports

import type { IMailFact } from '@flamox365/email-model';
import { row, table, textToHtml } from '../html/emailHtml.js';
import { font } from '../html/emailText.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import type { EmailFactsStyle } from '../models/IEmailTextStyle.js';
import type { EmailTone } from '../paint/IEmailPalette.js';
import { twoColumns } from './factCells.js';

// #endregion

/** Draws facts. Their labels take the second color, like the small lines above the headings of a website. */
type FactRenderer = (facts: ReadonlyArray<IMailFact>, context: IEmailRenderContext) => string;

/** One part of a fact with its own look. */
function line(context: IEmailRenderContext, tone: EmailTone, css: string, value: string): string {
    return `<div${context.paint.attributes({ text: tone }, css)}>${textToHtml(value)}</div>`;
}

/** Values under a strong line, two in a row. */
const renderGrid: FactRenderer = (facts, context) =>
    twoColumns(facts, 24, 24, ({ label, value }) => ({
        content: line(context, 'accent', font(context, 14, 20, 600), label) + line(context, 'strong', `${font(context, 20, 28, 700)};padding-top:2px`, value),
        attributes: context.paint.attributes({ border: 'strong' }, 'border-top:2px solid;padding-top:12px', 'stack'),
    }));

/** Label and value side by side, each row under a fine line. */
const renderRows: FactRenderer = (facts, context) => {
    const { size, strongWeight, hasItalicLabels } = context.text;
    const labelCss = `width:180px;border-top:1px solid;padding:15px 20px 15px 0;${font(context, size - 1, 27)}${hasItalicLabels ? ';font-style:italic' : ''}`;
    const valueCss = `border-top:1px solid;padding:15px 0;${font(context, size, 27, hasItalicLabels ? 400 : strongWeight)}`;
    return table(
        facts
            .map(
                ({ label, value }) =>
                    `<tr><td width="180" valign="top"${context.paint.attributes({ text: 'accent', border: 'line' }, labelCss, 'label fact')}>${textToHtml(label)}</td><td valign="top"${context.paint.attributes({ text: 'strong', border: 'line' }, valueCss, 'value')}>${textToHtml(value)}</td></tr>`,
            )
            .join(''),
    );
};

/** Quiet box around all facts. */
const renderBox: FactRenderer = (facts, context) =>
    table(
        row(
            twoColumns(facts, 24, 20, ({ label, value }) => ({
                content: line(context, 'accent', font(context, 15, 21, 600), label) + line(context, 'strong', font(context, 18, 27, 600), value),
            })),
            context.paint.attributes({ fill: 'tint' }, `border-radius:${context.round(context.text.radius)}px;padding:26px 28px`),
        ),
    );

/** Centered values between fine lines. */
const renderCentered: FactRenderer = (facts, context) =>
    table(
        row(
            twoColumns(facts, 28, 0, ({ label, value }) => ({
                content:
                    line(context, 'accent', `${font(context, 15, 21)};text-align:center`, label) +
                    line(context, 'strong', `${font(context, 20, 28, 600)};text-align:center;padding-top:2px`, value),
                attributes: context.paint.attributes({ border: 'line' }, 'border-top:1px solid;padding:20px 0', 'stack'),
            })),
            context.paint.attributes({ border: 'line' }, 'border-bottom:1px solid'),
        ),
    );

/** Every fact in its own frame. */
const renderFramed: FactRenderer = (facts, context) =>
    twoColumns(facts, 14, 14, ({ label, value }) => ({
        content: line(context, 'accent', font(context, 14, 20), label) + line(context, 'strong', `${font(context, 18, 26, 700)};padding-top:4px`, value),
        attributes: context.paint.attributes(
            { fill: 'card', border: 'line' },
            `border:1px solid;border-radius:${context.round(context.text.radius)}px;padding:16px 20px`,
            'stack',
        ),
    }));

/** Every fact on its own tile; the first one stands out in the main color. */
const renderTiles: FactRenderer = (facts, context) =>
    twoColumns(facts, 10, 10, ({ label, value }, index) => ({
        content:
            line(context, index === 0 ? 'onBrand' : 'accent', font(context, 13, 19, 600), label) +
            line(context, index === 0 ? 'onBrand' : 'strong', `${font(context, 19, 26, 700)};letter-spacing:-0.2px;padding-top:8px`, value),
        attributes: context.paint.attributes(
            index === 0 ? { fill: 'brand', border: 'brand' } : { fill: 'card', border: 'line' },
            `border:1px solid;border-radius:${context.round(context.text.radius)}px;padding:18px 22px`,
            'stack',
        ),
    }));

/** One renderer per presentation of facts. */
export const FACT_RENDERERS: Readonly<Record<EmailFactsStyle, FactRenderer>> = {
    GRID: renderGrid,
    ROWS: renderRows,
    BOX: renderBox,
    CENTERED: renderCentered,
    FRAMED: renderFramed,
    TILES: renderTiles,
};
