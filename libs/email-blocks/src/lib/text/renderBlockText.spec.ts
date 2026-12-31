// #region Imports

import type { MailBlock } from '@flamox365/email-model';
import { describe, expect, it } from 'vitest';
import { renderBlockText } from './renderBlockText.js';

// #endregion

describe('renderBlockText', () => {
    it.each<[string, MailBlock, string]>([
        ['the address of a button', { kind: 'BUTTON', label: 'Open', url: 'https://example.org/a' }, 'Open: https://example.org/a'],
        [
            'the address of a link that hides it',
            { kind: 'LINK', line: { label: '', value: 'More', suffix: '', url: 'https://example.org/b' } },
            'More: https://example.org/b',
        ],
        [
            'the visible text of a link with a label',
            { kind: 'LINK', line: { label: 'Phone: ', value: '030 123', suffix: ' (office)', url: 'tel:030123' } },
            'Phone: 030 123 (office)',
        ],
        [
            'every fact on its own line',
            {
                kind: 'FACTS',
                facts: [
                    { label: 'A', value: '1' },
                    { label: 'B', value: '2' },
                ],
            },
            'A: 1\nB: 2',
        ],
        ['the numbers of an ordered list', { kind: 'LIST', ordered: true, items: ['First', 'Second'] }, '1. First\n2. Second'],
        [
            'a signature without empty lines',
            { kind: 'SIGNATURE', text: '', lines: [{ label: 'Mail ', value: 'a@example.org', suffix: '', url: '' }] },
            'Mail a@example.org',
        ],
        ['rich text without markup', { kind: 'DYNAMIC_CONTENT', html: '<p>One</p>\n<ul><li>Two &amp; three</li></ul>' }, 'One Two & three'],
        ['rich text around damaged characters', { kind: 'DYNAMIC_CONTENT', html: '<p>One\udc00\udc00</p> <p>two</p>' }, 'One\udc00\udc00 two'],
    ])('writes %s', (_name, block, text) => {
        expect(renderBlockText(block)).toBe(text);
    });
});
