// #region Imports

import type { IPrintedText } from './IPrintedText.js';

// #endregion

/**
 * Finds texts of one page whose letters cover each other.
 *
 * @public
 * @param texts - The printed texts.
 * @returns The pairs of texts.
 */
export function collidingTexts(texts: readonly IPrintedText[]): (readonly [string, string])[] {
    const boxes = texts.map((entry) => ({ ...entry, right: entry.x + entry.width, top: entry.baseline - entry.size * 0.7 }));
    return boxes.flatMap((first, index) =>
        boxes
            .slice(index + 1)
            .filter(
                (second) =>
                    second.page === first.page &&
                    Math.min(first.right, second.right) - Math.max(first.x, second.x) > 1 &&
                    Math.min(first.baseline, second.baseline) - Math.max(first.top, second.top) > 1,
            )
            .map((second) => [first.text, second.text] as const),
    );
}
