// #region Imports

import { type DesignId, findFont, fontFaces } from '@flamox365/design-model';
import { readEmailDesign, toMailImageCid } from '@flamox365/email-model';
import { renderAreas } from './areas/renderAreas.js';
import { createContext, installedFonts } from './createContext.js';
import { escapeHtml, row } from './html/emailHtml.js';
import { phoneRules } from './html/phoneRules.js';
import type { IEmailRenderInput } from './IEmailRenderInput.js';
import { EMAIL_LAYOUTS } from './layouts/emailLayouts.js';
import { renderLogo } from './renderLogo.js';

// #endregion

const BASE_RULES =
    'body{margin:0;padding:0;width:100%!important;-webkit-text-size-adjust:100%}p,h1,h2,div{overflow-wrap:anywhere}a{text-underline-offset:2px}.logo-light{display:none}';

/**
 * Renders one email as HTML for every mail program. The same input always gives the same document.
 *
 * @public
 * @param input - Everything the email consists of.
 * @returns The complete HTML document. Its pictures are named by content identifiers and travel as attachments.
 */
export function renderEmail(input: IEmailRenderInput): string {
    const { blocks } = input;
    // An email always leaves, also when a stored choice belongs to another version of the directory.
    const { settings } = readEmailDesign(input.settings);
    const layout = EMAIL_LAYOUTS[settings.design as DesignId];
    const [headingFont, textFont] = [findFont(settings.headingFont), findFont(settings.textFont)];
    const context = createContext(layout, settings, input.brandColor);
    const { paint } = context;
    const foot = context.space(48);
    const [first, ...rest] = blocks;
    const hasTitle = first?.kind === 'HEADING';
    const imageId = settings.showImage ? settings.imageId : null;
    const body = layout.render({
        context,
        heading: hasTitle ? first.text : null,
        blocks: hasTitle ? rest : blocks,
        areas: renderAreas({ areas: input.areas, labels: input.labels, locale: input.locale, context }),
        hasPicture: imageId !== null,
        logo: (width, surface) => renderLogo({ ...input, settings }, context, width, surface),
        picture: (width, height, css = '') =>
            imageId === null
                ? ''
                : `<img src="cid:${toMailImageCid({ kind: 'PICTURE', id: imageId, width, height })}" alt="" width="${width}" class="pic" style="display:block;width:100%;max-width:${width}px;height:auto;border:0${css === '' ? '' : `;${css}`}">`,
    });
    const scheme = settings.appearance === 'system' ? 'light dark' : settings.appearance;
    const styles = [
        ...new Set([headingFont, textFont].map((font) => fontFaces(font, `${input.portalUrl}/assets/fonts/email`))),
        `:root{color-scheme:${scheme};supported-color-schemes:${scheme}}`,
        BASE_RULES,
        phoneRules(context.headingFace.tracking),
        paint.darkRules(),
    ].join('');
    const page = paint.attributes({ fill: 'ground' }, 'border-collapse:separate;width:100%');
    return [
        `<!doctype html><html lang="${escapeHtml(input.locale)}" xmlns="http://www.w3.org/1999/xhtml"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="format-detection" content="telephone=no,date=no,address=no,email=no"><meta name="color-scheme" content="${scheme}"><meta name="supported-color-schemes" content="${scheme}"><title>${escapeHtml(input.subject)}</title>`,
        `<style>${styles}</style>`,
        `<!--[if mso]><style>*{font-family:${installedFonts(textFont)}!important}h1,h1 *,h2,h2 *{font-family:${installedFonts(headingFont)}!important}</style><![endif]--></head>`,
        `<body${paint.attributes({ fill: 'ground' }, 'margin:0;padding:0')}>`,
        `<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;mso-hide:all">${escapeHtml(input.preheader)}</div>`,
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${page}>${body}${row('&nbsp;', ` height="${foot}" style="height:${foot}px;font-size:0;line-height:0"`)}</table>`,
        '</body></html>',
    ].join('');
}
