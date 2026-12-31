// #region Imports

import { type DefaultTreeAdapterTypes, parseFragment, serializeOuter } from 'parse5';
import { font, headingFont } from '../html/emailText.js';
import { nodesBelow } from '../html/nodesBelow.js';
import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';
import type { IEmailTones } from '../paint/IEmailTones.js';

// #endregion

type Element = DefaultTreeAdapterTypes.Element;

const HEADING_GROWTH: Readonly<Record<string, number>> = { h1: 9, h2: 7, h3: 4, h4: 2, h5: 0, h6: 0 };
const CELL_ALIGNMENTS: readonly (string | undefined)[] = ['left', 'right', 'center'];

function setAttribute({ attrs }: Element, name: string, value: string): void {
    const attribute = attrs.find((candidate) => candidate.name === name);
    if (attribute === undefined) attrs.push({ name, value });
    else attribute.value = value;
}

/** Gives rich text that was already reduced to harmless markup the look of the design. */
export function renderDynamicContent(html: string, context: IEmailRenderContext): string {
    if (html === '') return '';
    const { size, lineHeight, strongWeight } = context.text;
    // Tables list products and positions; a design with framed facts frames them as well.
    const isFramed = context.text.facts === 'FRAMED';
    const text = font(context, size, lineHeight);
    const wrapper = parseFragment('<div></div>').childNodes[0] as Element;
    wrapper.childNodes = parseFragment(wrapper, html, {}).childNodes;
    const paint = (target: Element, tones: IEmailTones, css: string): void => {
        for (const [, name, value] of context.paint.attributes(tones, css).matchAll(/ (class|style)="([^"]*)"/gu)) {
            setAttribute(target, name as string, value as string);
        }
    };
    const cell = `border-bottom:1px solid;padding:${isFramed ? '12px 16px' : '11px 12px 11px 0'};vertical-align:top`;
    const paintCell = (target: Element, tones: IEmailTones, cellFont: string, usualAlignment?: string): void => {
        const wanted = target.attrs.find(({ name }) => name === 'align')?.value.toLowerCase();
        const alignment = CELL_ALIGNMENTS.includes(wanted) ? wanted : usualAlignment;
        paint(target, { ...tones, border: 'line' }, `${cell};${alignment === undefined ? '' : `text-align:${alignment};`}${cellFont}`);
    };
    const paintElement = (target: Element): void => {
        const { tagName } = target;
        switch (tagName) {
            case 'p':
                return paint(target, { text: 'text' }, `margin:0 0 12px;${text}`);
            case 'blockquote':
                return paint(target, { text: 'mute', border: 'second' }, `margin:0 0 12px;border-left:3px solid;padding-left:16px;${text}`);
            case 'ul':
            case 'ol':
                return paint(target, { text: 'text' }, `margin:0 0 12px;padding-left:26px;${text}`);
            case 'li':
                return paint(target, { text: 'text' }, `margin:0 0 6px;${text}`);
            case 'details':
            case 'div':
            case 'figcaption':
            case 'summary':
                return paint(target, { text: 'text' }, text);
            case 'a':
                return paint(target, { text: 'link' }, `font-weight:${strongWeight}`);
            case 'code':
            case 'pre':
                return paint(target, { text: 'text', fill: 'tint' }, `font-size:${size - 2}px;line-height:${lineHeight - 4}px`);
            case 'hr':
                return paint(target, { border: 'line' }, 'border:0;border-top:1px solid;margin:16px 0');
            case 'img':
                return paint(target, {}, 'display:block;max-width:100%;height:auto');
            case 'h1':
            case 'h2':
            case 'h3':
            case 'h4':
            case 'h5':
            case 'h6': {
                const growth = HEADING_GROWTH[tagName] ?? 0;
                const tone = tagName === 'h1' || tagName === 'h2' ? 'title' : 'strong';
                return paint(target, { text: tone }, `margin:0 0 10px;${headingFont(context, size + growth, lineHeight + growth)}`);
            }
            case 'table':
                for (const [name, value] of Object.entries({ width: '100%', cellpadding: '0', cellspacing: '0', border: '0' })) {
                    setAttribute(target, name, value);
                }
                // With collapsed borders the frame and the line of the last row become one.
                return paint(
                    target,
                    isFramed ? { fill: 'card', border: 'line' } : {},
                    `${isFramed ? 'border:1px solid;' : ''}border-collapse:collapse;width:100%;margin:0 0 12px`,
                );
            case 'th':
                return paintCell(target, { text: 'strong' }, font(context, size - 1, lineHeight - 3, 700), 'left');
            case 'td':
                return paintCell(target, { text: 'text' }, font(context, size - 1, lineHeight - 3));
        }
    };
    for (const node of nodesBelow(wrapper)) {
        if ('tagName' in node) paintElement(node);
    }
    paint(wrapper, { text: 'text' }, `${text};text-align:left`);
    return serializeOuter(wrapper);
}
