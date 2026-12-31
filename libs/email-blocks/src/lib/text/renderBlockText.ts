// #region Imports

import type { MailBlock, MailBlockKind, MailBlockOf } from '@flamox365/email-model';
import { parseFragment } from 'parse5';
import { nodesBelow } from '../html/nodesBelow.js';
import { renderLineText } from './renderLineText.js';

// #endregion

type TextRenderers = { readonly [TKind in MailBlockKind]: (block: MailBlockOf<TKind>) => string };

const renderers: TextRenderers = {
    HEADING: ({ text }) => text,
    PARAGRAPH: ({ text }) => text,
    NOTICE: ({ text }) => text,
    CODE: ({ fact }) => `${fact.label}: ${fact.value}`,
    FACTS: ({ facts }) => facts.map(({ label, value }) => `${label}: ${value}`).join('\n'),
    BUTTON: ({ label, url }) => `${label}: ${url}`,
    LINK: ({ line }) => (line.label === '' ? `${line.value}: ${line.url}` : renderLineText(line)),
    LIST: ({ items, ordered }) => items.map((item, index) => `${ordered ? `${index + 1}.` : '•'} ${item}`).join('\n'),
    DIVIDER: () => '—',
    SPACER: () => '',
    SIGNATURE: ({ text, lines }) => [text, ...lines.map(renderLineText)].filter(Boolean).join('\n'),
    FOOTNOTE: ({ text }) => text,
    DYNAMIC_CONTENT: ({ html }) =>
        [...nodesBelow(parseFragment(html))]
            .map((node) => ('value' in node ? node.value : ''))
            .join('')
            .replace(/\s+/gu, ' ')
            .trim(),
};

/**
 * Writes a content element for the text part of an email. The design makes no difference here.
 *
 * @public
 * @param block - The finished content element.
 * @returns The text with one line per entry, or an empty text for an element without words.
 */
export function renderBlockText(block: MailBlock): string {
    const render = renderers[block.kind] as (value: MailBlock) => string;
    return render(block);
}
