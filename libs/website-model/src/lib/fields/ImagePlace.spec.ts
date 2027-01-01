// #region Imports

import type { DesignId } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { blockDefinitions } from '../blocks/blockDefinitions.js';
import type { Field } from './Field.js';
import { ImageField } from './ImageField.js';
import { ImageListField } from './ImageListField.js';
import { imagePlaceSize } from './ImagePlace.js';
import { RecordImagesField } from './RecordImagesField.js';

// #endregion

const designs: readonly DesignId[] = ['classic', 'article', 'compact', 'focus', 'magazine', 'split', 'stage'];

describe('imagePlaceSize', () => {
    it('knows where the website shows the images of every section', () => {
        const unknown = Object.entries(blockDefinitions).flatMap(([type, { fields }]) =>
            Object.entries(fields as Readonly<Record<string, Field<unknown>>>)
                .filter(([, field]) => (field instanceof ImageField || field instanceof ImageListField || field instanceof RecordImagesField) && !field.place)
                .map(([name]) => `${type}.${name}`),
        );
        expect(unknown).toEqual([]);
    });

    it('depends on the design, except for a picture beside a shared link', () => {
        const shapes = designs.map((design) => imagePlaceSize('hero', design).desktop);
        expect(new Set(shapes.map(({ width, height }) => width / height)).size).toBe(designs.length);
        for (const design of designs) expect(imagePlaceSize('share', design)).toEqual({ desktop: { width: 1200, height: 630 } });
    });
});
