// #region Imports

import { Color } from '@flamox365/design-model';
import { toMailImageCid } from '@flamox365/email-model';
import { escapeHtml } from './html/emailHtml.js';
import { headingFont } from './html/emailText.js';
import type { IEmailRenderInput } from './IEmailRenderInput.js';
import type { IEmailRenderContext } from './models/IEmailRenderContext.js';
import type { EmailTone } from './paint/IEmailPalette.js';

// #endregion

/** Logo or name of the sender. On dark or colored surfaces the light logo appears, or the logo on a white plate. */
export function renderLogo(input: IEmailRenderInput, context: IEmailRenderContext, width: number, surface: EmailTone): string {
    const { settings, senderName, hasLogo } = input;
    const isOnBrand = surface === 'brand' || surface === 'night';
    const text = surface === 'night' ? 'onNight' : 'onBrand';
    const name = escapeHtml(senderName);
    if (!settings.showLogo || (!hasLogo && settings.lightLogoId === null)) {
        const css = `${headingFont(context, 22, 30)};text-align:${context.text.align}`;
        return `<div${context.paint.attributes({ text: isOnBrand ? text : 'strong' }, css)}>${name}</div>`;
    }
    const isCentered = context.text.align === 'center';
    const margin = isCentered ? ';margin:0 auto' : '';
    const image = (cid: string, classes = '', display = 'block'): string =>
        `<img src="cid:${cid}" alt="${name}" width="${width}"${classes === '' ? '' : ` class="${classes}"`} style="display:${display};width:${width}px;max-width:100%;height:auto;border:0${margin}">`;
    const plate = (content: string, css: string, classes = ''): string =>
        `<table role="presentation"${isCentered ? ' align="center"' : ''} cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate${margin}"><tr><td${classes === '' ? '' : ` class="${classes}"`} style="${css}">${content}</td></tr></table>`;
    const main = toMailImageCid({ kind: 'TENANT_LOGO' });
    const light = settings.lightLogoId === null ? null : toMailImageCid({ kind: 'LIGHT_LOGO', id: settings.lightLogoId });
    const isDarkSurface = isOnBrand ? context.paint.color(text) === Color.white.toString() : settings.appearance === 'dark';
    if (light !== null && (isDarkSurface || !hasLogo)) return image(light);
    if (isDarkSurface || isOnBrand) return plate(image(main), 'background-color:#ffffff;border-radius:12px;padding:12px 16px');
    if (!context.paint.isAdaptive) return image(main);
    return light === null
        ? plate(image(main), 'padding:0', 'logo-plate')
        : `${image(main, 'logo-main')}<!--[if !mso]><!-->${image(light, 'logo-light', 'none')}<!--<![endif]-->`;
}
