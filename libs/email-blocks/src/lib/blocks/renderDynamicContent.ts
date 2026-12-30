// #region Imports

import { load } from 'cheerio';
import { font, headingFont } from '../html/emailText.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import type { IEmailTones } from '../paint/IEmailTones.js';

// #endregion

const HEADING_GROWTH: Readonly<Record<string, number>> = { h1: 9, h2: 7, h3: 4, h4: 2, h5: 0, h6: 0 };

/** Gives rich text that was already reduced to harmless markup the look of the design. */
export function renderDynamicContent(html: string, context: IEmailRenderContext): string {
    if (html === '') return '';
    const { size, lineHeight, strongWeight } = context.text;
    // Tables list products and positions; a design with framed facts frames them as well.
    const isFramed = context.text.facts === 'FRAMED';
    const text = font(context, size, lineHeight);
    const $ = load('<div></div>', { xmlMode: false }, false);
    const wrapper = $('div').first().html(html);
    const paint = (target: typeof wrapper, tones: IEmailTones, css: string): void => {
        for (const [, name, value] of context.paint.attributes(tones, css).matchAll(/ (class|style)="([^"]*)"/gu)) {
            target.attr(name as string, value as string);
        }
    };
    const style = (selector: string, tones: IEmailTones, css: string): void => paint(wrapper.find(selector) as typeof wrapper, tones, css);
    style('p', { text: 'text' }, `margin:0 0 12px;${text}`);
    style('blockquote', { text: 'mute', border: 'second' }, `margin:0 0 12px;border-left:3px solid;padding-left:16px;${text}`);
    style('ul,ol', { text: 'text' }, `margin:0 0 12px;padding-left:26px;${text}`);
    style('li', { text: 'text' }, `margin:0 0 6px;${text}`);
    style('details,div,figcaption,summary', { text: 'text' }, text);
    style('a', { text: 'link' }, `font-weight:${strongWeight}`);
    style('code,pre', { text: 'text', fill: 'tint' }, `font-size:${size - 2}px;line-height:${lineHeight - 4}px`);
    style('hr', { border: 'line' }, 'border:0;border-top:1px solid;margin:16px 0');
    style('img', {}, 'display:block;max-width:100%;height:auto');
    for (const [tag, growth] of Object.entries(HEADING_GROWTH)) {
        const tone = tag === 'h1' || tag === 'h2' ? 'title' : 'strong';
        style(tag, { text: tone }, `margin:0 0 10px;${headingFont(context, size + growth, lineHeight + growth)}`);
    }
    wrapper.find('table').attr({ width: '100%', cellpadding: '0', cellspacing: '0', border: '0' });
    // With collapsed borders the frame and the line of the last row become one.
    style(
        'table',
        isFramed ? { fill: 'card', border: 'line' } : {},
        `${isFramed ? 'border:1px solid;' : ''}border-collapse:collapse;width:100%;margin:0 0 12px`,
    );
    const cell = `border-bottom:1px solid;padding:${isFramed ? '12px 16px' : '11px 12px 11px 0'};vertical-align:top`;
    style('th', { text: 'strong', border: 'line' }, `${cell};text-align:left;${font(context, size - 1, lineHeight - 3, 700)}`);
    style('td', { text: 'text', border: 'line' }, `${cell};${font(context, size - 1, lineHeight - 3)}`);
    for (const align of ['left', 'right', 'center']) {
        wrapper.find(`th[align="${align}"],td[align="${align}"]`).css('text-align', align);
    }
    paint(wrapper, { text: 'text' }, `${text};text-align:left`);
    return $.html();
}
