// #region Imports

import { describe, expect, it } from 'vitest';
import { blockDefinition, blockDefinitions, type BlockType } from './blockDefinitions.js';

// #endregion

const types = Object.keys(blockDefinitions) as BlockType[];
const website = (values: { design?: 'stage' | 'focus'; prices?: boolean; finder?: boolean } = {}) => ({
    settings: { design: values.design ?? ('stage' as const), prices: values.prices ?? true },
    pages: [{ id: 'finder', name: 'Finden', enabled: values.finder ?? true }],
});

describe('BlockDefinition', () => {
    it.each(types)('creates valid settings for a new block of the type %s', (type) => {
        const definition = blockDefinition(type);
        const properties = definition.createProperties();
        expect(definition.schema.parse(properties)).toEqual(properties);
        expect(definition.schema.parse({})).toEqual(properties);
    });

    it('explains why a design ignores a setting', () => {
        const { fields } = blockDefinitions.introduction;
        const field = Object.values(fields).find((candidate) => candidate.requires?.ignoredBy);
        expect(field?.availability({}, website()).available).toBe(true);
        expect(field?.availability({}, website({ design: 'focus' }))).toEqual({
            available: false,
            reason: 'Im Design „Fokus“ steht das Bild immer über dem Text.',
        });
    });

    it('shows every record while none is selected and asks for a choice only where one is needed', () => {
        const { guide, products } = blockDefinitions;
        const posts = [{ value: 'post-1', label: 'Holz lagern' }];
        const unselected = guide.createProperties({ posts });
        expect(unselected.picked).toEqual([]);
        expect(guide.emptyReason(unselected, website())).toBeUndefined();
        expect(guide.emptyReason(unselected, website(), { posts })).toBeUndefined();
        expect(guide.emptyReason(unselected, website(), { posts: [] })).toBe('Dafür ist noch nichts angelegt.');
        expect(products.emptyReason({ ...products.createProperties(), source: 'picked' }, website())).toBe('Wähle mindestens einen Eintrag aus.');
    });

    it('turns off a setting while the setting it belongs to is off', () => {
        const field = blockDefinitions.consent.fields.advertising;
        expect(field.availability({ measure: false }, website()).available).toBe(false);
        expect(field.availability({ measure: true }, website()).available).toBe(true);
    });
});
