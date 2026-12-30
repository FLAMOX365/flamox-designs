// #region Imports

import type { IDesign } from './IDesign.js';
import { article } from './article.js';
import { classic } from './classic.js';
import { compact } from './compact.js';
import { focus } from './focus.js';
import { magazine } from './magazine.js';
import { split } from './split.js';
import { stage } from './stage.js';

// #endregion

const directory = [stage, split, focus, magazine, article, compact, classic] as const;

/**
 * The identifier of a design. Every library that draws a medium maps each of them to one drawing, so the compiler finds a missing one.
 *
 * @public
 */
export type DesignId = (typeof directory)[number]['id'];

/**
 * Every design, in the order of the selection. Withdrawn designs are part of the list.
 *
 * @public
 */
export const designs: readonly IDesign<DesignId>[] = Object.freeze([...directory]);

/**
 * The design of everything that has no own one.
 *
 * @public
 */
export const defaultDesign: IDesign<DesignId> = stage;

/**
 * Checks a stored or submitted value.
 *
 * @public
 * @param value - Any value.
 * @returns Whether the value names a design.
 */
export function isDesignId(value: unknown): value is DesignId {
    return designs.some(({ id }) => id === value);
}

/**
 * Finds a design by its identifier.
 *
 * @public
 * @param id - A stored identifier.
 * @returns The design.
 * @throws A RangeError for an unknown identifier, so a caller never shows another design by accident.
 */
export function findDesign(id: string): IDesign<DesignId> {
    const design = designs.find((candidate) => candidate.id === id);
    if (!design) throw new RangeError(`Unknown design: ${id}.`);
    return design;
}

/**
 * Lists the designs of a selection. A withdrawn design stays visible while it is the current one.
 *
 * @public
 * @param current - The identifier of the design in use.
 * @returns The designs in the order of the selection.
 */
export function selectableDesigns(current?: string | null): readonly IDesign<DesignId>[] {
    return designs.filter(({ id, selectable }) => selectable || id === current);
}
