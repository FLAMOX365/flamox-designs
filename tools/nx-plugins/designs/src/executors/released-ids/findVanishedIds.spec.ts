// #region Imports

import { describe, expect, it } from 'vitest';
import { findVanishedIds } from './findVanishedIds.js';

// #endregion

describe('findVanishedIds', () => {
    const released = { designs: ['stage', 'split'], fonts: ['inter'] };

    it('accepts new identifiers', () => {
        // Arrange
        const current = { designs: ['split', 'stage', 'new'], fonts: ['inter', 'new'] };
        // Act
        const vanished = findVanishedIds(released, current);
        // Assert
        expect(vanished).toEqual([]);
    });

    it('reports a removed and a renamed identifier', () => {
        // Arrange
        const current = { designs: ['stage', 'halves'], fonts: [] };
        // Act
        const vanished = findVanishedIds(released, current);
        // Assert
        expect(vanished).toEqual(['designs/split', 'fonts/inter']);
    });
});
