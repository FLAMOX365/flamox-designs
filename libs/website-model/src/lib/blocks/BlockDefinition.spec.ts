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
        expect(definition.createSchema().parse(properties)).toEqual(properties);
        expect(definition.createSchema().parse({})).toEqual(properties);
    });

    it('starts with texts in the language of the website', () => {
        const { process, questions } = blockDefinitions;
        const texts = { 'How it works': 'So läuft es ab', Quote: 'Angebot', 'Do I need a chimney?': 'Brauche ich einen Schornstein?' };
        const { title, lead, steps } = process.createProperties({}, texts);
        expect([title, lead, steps[2]?.name]).toEqual(['So läuft es ab', 'From your first visit to your first fire.', 'Angebot']);
        expect(questions.createSchema(texts).parse({}).questions[0]?.question).toBe('Brauche ich einen Schornstein?');
    });

    it('explains why a design ignores a setting', () => {
        const { fields } = blockDefinitions.introduction;
        const field = Object.values(fields).find((candidate) => candidate.requires?.ignoredBy);
        expect(field?.availability({}, website()).available).toBe(true);
        expect(field?.availability({}, website({ design: 'focus' }))).toEqual({
            available: false,
            reason: 'In the “Focus” design, the image is always above the text.',
        });
    });

    it('shows every record while none is selected and asks for a choice only where one is needed', () => {
        const { guide, products } = blockDefinitions;
        const posts = [{ value: 'post-1', label: 'Holz lagern' }];
        const unselected = guide.createProperties({ posts });
        expect(unselected.picked).toEqual([]);
        expect(guide.emptyReason(unselected, website())).toBeUndefined();
        expect(guide.emptyReason(unselected, website(), { posts })).toBeUndefined();
        expect(guide.emptyReason(unselected, website(), { posts: [] })).toBe('records');
        expect(products.emptyReason({ ...products.createProperties(), source: 'picked' }, website())).toBe('choice');
    });

    it('names the property that is missing, and never asks for a choice where there is nothing to choose from', () => {
        const { introduction, products, video } = blockDefinitions;
        const picked = { ...products.createProperties(), source: 'picked' };
        expect(products.findMissing(picked, website(), { products: [{ value: 'linea', label: 'Linea' }] })).toEqual({
            property: 'picked',
            reason: 'choice',
        });
        expect(products.findMissing(picked, website(), { products: [] })).toEqual({ property: 'picked', reason: 'records' });
        expect(video.findMissing(video.createProperties(), website())?.property).toBe('videoUrl');
        expect(introduction.findMissing(introduction.createProperties(), website())).toBeUndefined();
    });

    it('turns off a setting while the setting it belongs to is off', () => {
        const field = blockDefinitions.consent.fields.advertising;
        expect(field.availability({ measure: false }, website()).available).toBe(false);
        expect(field.availability({ measure: true }, website()).available).toBe(true);
    });

    it('offers the logo only while the header shows one', () => {
        const { logoImage } = blockDefinitions.header.fields;
        const shownWith = ['sign', 'both', 'name'].filter((logo) => logoImage.availability({ logo }, website()).available);
        expect(shownWith).toEqual(['sign', 'both']);
    });
});
