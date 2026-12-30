// #region Imports

import { designs } from '@flamox365/design-model';
import { compile } from 'sass';
import { describe, expect, it } from 'vitest';

// #endregion

const styles = ['page/BookingPageComponent.scss', 'hero/BookingHeroComponent.scss'].map((file) => compile(`${import.meta.dirname}/../${file}`).css);

describe('bookingDesigns', () => {
    it.each(designs.map(({ id }) => id))('arranges page and head of %s', (id) => {
        for (const css of styles) expect(css).toMatch(new RegExp(`data-design="?'?${id}`, 'u'));
    });
});
