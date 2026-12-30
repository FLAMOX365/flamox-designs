// #region Imports

import type { IDesignTemplate } from './IDesignTemplate.js';
import type { IDesignTemplateLook } from './IDesignTemplateLook.js';

// #endregion

type LookChoices = 'corners' | 'spacing' | 'appearance' | 'ground' | 'headingColor';
type Look = Omit<IDesignTemplateLook, LookChoices> & Partial<Pick<IDesignTemplateLook, LookChoices>>;

const standard: Pick<IDesignTemplateLook, LookChoices> = { corners: 'soft', spacing: 'normal', appearance: 'light', ground: 'neutral', headingColor: 'dark' };

const template = <const TId extends string>(
    id: TId,
    { look, ...texts }: Pick<IDesignTemplate, 'name' | 'description' | 'picture'> & { readonly look: Look },
): IDesignTemplate<TId> => Object.freeze({ id, ...texts, look: Object.freeze({ ...standard, ...look }) });

const directory = [
    template('studio', {
        name: 'Stove studio',
        description: 'A large picture and warm colors, everything at a glance.',
        look: { design: 'stage', mainColor: '#b3261e', secondColor: '#e3a11c', headingFont: 'manrope', textFont: 'inter', ground: 'warm' },
        picture: 'starter:evening',
    }),
    template('business-card', {
        name: 'Business card',
        description: 'Short and calm, only what matters most.',
        look: { design: 'focus', mainColor: '#1f4e5f', secondColor: '#d98e4a', headingFont: 'dm-sans', textFont: 'dm-sans', corners: 'round' },
        picture: 'starter:building',
    }),
    template('exhibition', {
        name: 'Showroom',
        description: 'Clear frames that put the exhibition first.',
        look: { design: 'article', mainColor: '#8c3b1f', secondColor: '#3f5b56', headingFont: 'outfit', textFont: 'inter' },
        picture: 'starter:exhibition',
    }),
    template('craft', {
        name: 'Crafts and installation',
        description: 'Compact and factual, made for businesses that install and service.',
        look: {
            design: 'compact',
            mainColor: '#23405c',
            secondColor: '#e08a2b',
            headingFont: 'archivo',
            textFont: 'inter',
            corners: 'square',
            spacing: 'tight',
            ground: 'cool',
        },
        picture: 'starter:country-house',
    }),
    template('sites', {
        name: 'Several sites',
        description: 'Two halves that put place and contact side by side.',
        look: {
            design: 'split',
            mainColor: '#2f5d50',
            secondColor: '#d9a441',
            headingFont: 'plus-jakarta-sans',
            textFont: 'plus-jakarta-sans',
        },
        picture: 'starter:building',
    }),
    template('premium', {
        name: 'Premium',
        description: 'Few large pictures and a lot of calm for high-end stoves.',
        look: {
            design: 'magazine',
            mainColor: '#6b4a2f',
            secondColor: '#a9927a',
            headingFont: 'newsreader',
            textFont: 'source-serif-4',
            corners: 'square',
            spacing: 'wide',
            ground: 'warm',
        },
        picture: 'starter:loft',
    }),
    template('stove-house', {
        name: 'Stove house',
        description: 'Text and picture side by side with calm colored areas.',
        look: {
            design: 'classic',
            mainColor: '#355641',
            secondColor: '#c7864b',
            headingFont: 'georgia',
            textFont: 'arial',
            ground: 'warm',
            headingColor: 'main',
        },
        picture: 'starter:exhibition',
    }),
] as const;

/**
 * The identifier of a template. Every medium describes each of them, so the compiler finds a missing one.
 *
 * @public
 */
export type DesignTemplateId = (typeof directory)[number]['id'];

/**
 * Every template, in the order of the selection.
 *
 * @public
 */
export const designTemplates: readonly IDesignTemplate<DesignTemplateId>[] = Object.freeze([...directory]);

/**
 * Finds a template by its identifier.
 *
 * @public
 * @param id - An identifier.
 * @returns The template.
 * @throws A RangeError for an unknown identifier, so a caller never applies another template by accident.
 */
export function findDesignTemplate(id: string): IDesignTemplate<DesignTemplateId> {
    const template = designTemplates.find((candidate) => candidate.id === id);
    if (!template) throw new RangeError(`Unknown template: ${id}.`);
    return template;
}
