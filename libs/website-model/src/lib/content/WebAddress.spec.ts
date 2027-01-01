// #region Imports

import { describe, expect, it } from 'vitest';
import { WebAddress } from './WebAddress.js';

// #endregion

describe('WebAddress', () => {
    it.each([
        ['https://www.example.com/stoves?size=7#prices', 'https://www.example.com/stoves?size=7#prices'],
        ['http://example.com', 'http://example.com/'],
        ['  www.example.com/stoves ', 'https://www.example.com/stoves'],
        ['example.com:8443', 'https://example.com:8443/'],
        ['öfen.example', 'https://xn--fen-rna.example/'],
    ])('reads "%s"', (value, address) => {
        expect(WebAddress.parse(value)).toBe(address);
    });

    it.each([
        '',
        'https://',
        'www',
        'localhost:4200',
        '127.0.0.1',
        'example.',
        'my stoves.com',
        'javascript:alert(1)',
        'data:text/html,hello',
        'ftp://example.com',
        'mailto:info@example.com',
        'https://example.com@evil.example',
        '//example.com',
        '/contact',
    ])('refuses "%s"', (value) => {
        expect(WebAddress.parse(value)).toBeUndefined();
    });
});
