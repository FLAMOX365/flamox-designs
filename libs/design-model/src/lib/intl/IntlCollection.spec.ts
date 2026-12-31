// #region Imports

import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';
import { describe, expect, it } from 'vitest';
import { formatLabel } from './formatLabel.js';
import { IntlCollection } from './IntlCollection.js';

// #endregion

class FormIntl extends ElementIntlBase {
    public send = 'Send';
    public step = 'Step {0} of {1}';
    constructor() {
        super();
    }
}

class PageIntl extends IntlCollection {
    public readonly form = new FormIntl();
}

describe('IntlCollection', () => {
    it('lists the English labels until an application assigns its translations', () => {
        const intl = new PageIntl();
        expect(intl.labels).toEqual({ 'form.send': 'Send', 'form.step': 'Step {0} of {1}' });
        intl.assign({ 'form.send': 'Absenden', 'form.step': ' ', 'form.unknown': 'x', 'other.send': 'x' });
        expect(intl.labels).toEqual({ 'form.send': 'Absenden', 'form.step': 'Step {0} of {1}' });
        expect(new PageIntl().form.send).toBe('Send');
    });

    it('asks for the translation of every label', () => {
        const german: Readonly<Record<string, string>> = { 'form.send': 'Absenden' };
        expect(new PageIntl().translate((label) => german[label] ?? '').labels).toEqual({ 'form.send': 'Absenden', 'form.step': 'Step {0} of {1}' });
    });

    it('gives every component the same language', () => {
        const intl = new PageIntl();
        intl.locale = 'de';
        expect([intl.locale, intl.form.locale]).toEqual(['de', 'de']);
    });

    it('fills values into a label', () => {
        expect(formatLabel(new PageIntl().form.step, 2, 4)).toBe('Step 2 of 4');
    });
});
