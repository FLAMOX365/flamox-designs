// #region Imports

import { formatLabel } from '@flamox365/design-model';
import { type EmailIntl, type IMailAreas, toMailImageCid } from '@flamox365/email-model';
import { columns, escapeHtml, row, shrinkTable, stack, table } from '../html/emailHtml.js';
import { font, headingFont } from '../html/emailText.js';
import { verticalPadding } from '../html/verticalPadding.js';
import type { IEmailAreaStyle } from '../models/IEmailAreaStyle.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';

// #endregion

/** What every area needs besides its content. */
interface IEmailAreaInput {
    readonly areas: IMailAreas;
    readonly intl: EmailIntl;
    readonly context: IEmailRenderContext;
}

type AreaRenderer = (input: IEmailAreaInput) => string;

const STAR_COLOR = '#e0a100';
const AWARD_WIDTH = 170;
const PORTRAIT_SIZE = 92;

function areaFont(context: IEmailRenderContext): string {
    const { textSize } = context.area;
    return font(context, textSize, textSize + 10);
}

function text(context: IEmailRenderContext, html: string, align: IEmailAreaStyle['align'] = context.area.align): string {
    return `<div${context.paint.attributes({ text: 'mute' }, `${areaFont(context)};text-align:${align}`)}>${html}</div>`;
}

function strong(context: IEmailRenderContext, value: string): string {
    return `<strong${context.paint.attributes({ text: 'strong' })}>${escapeHtml(value)}</strong>`;
}

function link(context: IEmailRenderContext, url: string, label: string): string {
    return `<a href="${escapeHtml(url)}"${context.paint.attributes({ text: 'link' }, 'font-weight:700;text-decoration:underline;white-space:nowrap')}>${escapeHtml(label)}</a>`;
}

/** Sets an area apart in the way of the design. */
function surface(context: IEmailRenderContext): string {
    const { paint, area } = context;
    const padding = verticalPadding(context, area.padding);
    const rounding = `border-radius:${context.round(area.radius)}px;padding:${padding}`;
    switch (area.surface) {
        case 'FILLED':
            return paint.attributes({ fill: 'panel' }, rounding, 'px');
        case 'FRAMED':
            return paint.attributes({ fill: 'panel', border: 'line' }, `border:1px solid;${rounding}`, 'px');
        case 'LINE':
            return paint.attributes({ border: 'line' }, `border-top:1px solid;padding:${padding}`);
        case 'PLAIN':
            return paint.attributes({}, `padding:${padding}`);
    }
}

/** An area with its heading. */
function box(context: IEmailRenderContext, title: string, content: string): string {
    const { area, paint } = context;
    const css = `margin:0;${headingFont(context, area.headingSize, Math.round(area.headingSize * 1.25))};text-align:${area.align}`;
    return table(row(stack([`<h2${paint.attributes({ text: 'title' }, css)}>${escapeHtml(title)}</h2>`, content], context.space(18)), surface(context)));
}

/** Logo of an award beside its title; on phones the title stands below, because names of awards contain long words. */
function award(context: IEmailRenderContext, title: string, logoId: string | null): string {
    const { align } = context.area;
    const name = strong(context, title);
    if (logoId === null) return text(context, name);
    const image = `<img src="cid:${toMailImageCid({ kind: 'AWARD', id: logoId })}" alt="${escapeHtml(title)}" width="${AWARD_WIDTH - 28}" height="60" style="display:block;width:${AWARD_WIDTH - 28}px;height:60px">`;
    const plate = context.paint.attributes(
        { border: 'line' },
        `background-color:#ffffff;border:1px solid;border-radius:${context.round(6)}px;padding:11px 13px;font-size:0;line-height:0`,
    );
    const logo = `<table role="presentation" width="${AWARD_WIDTH}" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;width:${AWARD_WIDTH}px">${row(image, ` align="center"${plate}`)}</table>`;
    return shrinkTable(
        `<tr><td class="stack" width="${AWARD_WIDTH}" valign="middle" style="width:${AWARD_WIDTH}px">${logo}</td><td class="gap" width="22" style="width:22px;font-size:0">&nbsp;</td><td class="stack" valign="middle">${text(context, name, 'left')}</td></tr>`,
        align,
        align === 'center' ? 'cols mid' : 'cols',
    );
}

const renderContact: AreaRenderer = ({ areas: { contact }, intl, context }) => {
    if (contact === null) return '';
    const reach = [
        contact.phone === null ? '' : link(context, `tel:${contact.phone.replace(/[^\d+]/gu, '')}`, contact.phone),
        contact.email === null ? '' : link(context, `mailto:${contact.email}`, intl.contact.write),
    ]
        .filter(Boolean)
        .join(' &nbsp; ');
    const lines = [strong(context, contact.name), escapeHtml(contact.role ?? ''), reach].filter(Boolean).join('<br>');
    if (!contact.hasPortrait) return box(context, intl.contact.title, text(context, lines));
    const portrait = `<img src="cid:${toMailImageCid({ kind: 'PORTRAIT', userId: contact.userId })}" alt="${escapeHtml(contact.name)}" width="${PORTRAIT_SIZE}" height="${PORTRAIT_SIZE}" style="display:block;width:${PORTRAIT_SIZE}px;height:${PORTRAIT_SIZE}px;border-radius:50%">`;
    return box(
        context,
        intl.contact.title,
        shrinkTable(
            `<tr><td width="${PORTRAIT_SIZE + 22}" valign="middle" style="width:${PORTRAIT_SIZE + 22}px">${portrait}</td><td valign="middle">${text(context, lines, 'left')}</td></tr>`,
            context.area.align,
        ),
    );
};

const renderSteps: AreaRenderer = ({ areas: { steps }, intl, context }) => {
    if (steps.length === 0) return '';
    const cell = context.paint.attributes({ text: 'text' }, `padding:0 0 8px;${areaFont(context)};text-align:left`);
    return box(
        context,
        intl.steps.title,
        table(
            steps
                .map((step, index) => `<tr><td width="30" valign="top"${cell}>${index + 1}.</td><td valign="top"${cell}>${escapeHtml(step)}</td></tr>`)
                .join(''),
        ),
    );
};

/** Rating and comment share one area, because both come from the customer survey. */
const renderVoices: AreaRenderer = ({ areas: { rating, quote }, intl, context }) => {
    if (rating === null && quote === null) return '';
    const format = (value: number, digits: number): string =>
        new Intl.NumberFormat(intl.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
    const parts: string[] = [];
    if (rating !== null) {
        const filled = Math.round(rating.average);
        const stars = `<span aria-hidden="true" style="color:${STAR_COLOR};font-size:22px;letter-spacing:2px">${'★'.repeat(filled)}${'☆'.repeat(5 - filled)}</span>`;
        const average = strong(context, formatLabel(intl.reputation.rating, format(rating.average, 1)));
        parts.push(text(context, `${stars} &nbsp;${average} ${escapeHtml(formatLabel(intl.reputation.ratingCount, format(rating.answerCount, 0)))}`));
    }
    if (quote !== null) {
        const { textSize, align, hasQuoteLine } = context.area;
        const css = `margin:0;${headingFont(context, textSize + 3, textSize + 14)};text-align:${align}`;
        const words = `<p${context.paint.attributes({ text: 'title' }, css)}>${escapeHtml(formatLabel(intl.reputation.quote, quote))}</p>`;
        const comment = words + text(context, escapeHtml(intl.reputation.quoteSource));
        parts.push(hasQuoteLine ? table(row(comment, context.paint.attributes({ border: 'second' }, 'border-left:2px solid;padding-left:22px'))) : comment);
    }
    return box(context, intl.reputation.title, stack(parts, context.space(18)));
};

const renderAwards: AreaRenderer = ({ areas: { awards }, intl, context }) =>
    awards.length === 0
        ? ''
        : box(
              context,
              intl.awards.title,
              stack(
                  awards.map(({ title, logoId }) => award(context, title, logoId)),
                  16,
              ),
          );

const renderPlace: AreaRenderer = ({ areas: { place }, intl, context }) => {
    if (place === null) return '';
    const address = text(
        context,
        [strong(context, place.name), ...place.addressLines.map(escapeHtml), link(context, place.routeUrl, intl.place.route)].join('<br>'),
    );
    if (place.openingHours.length === 0) return box(context, intl.place.title, address);
    const hours = text(context, [strong(context, intl.place.openingHours), ...place.openingHours.map(escapeHtml)].join('<br>'));
    return box(
        context,
        intl.place.title,
        columns(
            `<tr><td class="stack" width="50%" valign="top" style="width:50%">${address}</td><td class="gap" width="24" style="width:24px;font-size:0">&nbsp;</td><td class="stack" width="50%" valign="top" style="width:50%">${hours}</td></tr>`,
        ),
    );
};

/** The links stand directly on the ground, so they need no heading and no card. */
const renderSocial: AreaRenderer = ({ areas: { social }, context }) => {
    if (social.length === 0) return '';
    const { area, paint } = context;
    const hasLine = area.surface === 'LINE';
    const sidePadding = area.padding.split(' ')[1] ?? '0';
    const links = social
        .map(
            ({ label, url }) =>
                `<a href="${escapeHtml(url)}"${paint.attributes({ text: 'link' }, 'font-weight:700;text-decoration:underline')}>${escapeHtml(label)}</a>`,
        )
        .join(' &nbsp;&nbsp;&nbsp; ');
    const css = `${hasLine ? 'border-top:1px solid;' : ''}padding:${context.space(22)}px ${sidePadding};${font(context, 16, 26, 700)};text-align:${area.align}`;
    return table(row(links, paint.attributes(hasLine ? { text: 'link', border: 'line' } : { text: 'link' }, css)));
};

/** All areas in the order they appear. Adding an area means one more renderer here. */
const AREA_RENDERERS: ReadonlyArray<AreaRenderer> = [renderContact, renderSteps, renderVoices, renderAwards, renderPlace, renderSocial];

/** Renders every switched-on area that has something to show. */
export function renderAreas(input: IEmailAreaInput): ReadonlyArray<string> {
    return AREA_RENDERERS.map((render) => render(input)).filter((area) => area !== '');
}
