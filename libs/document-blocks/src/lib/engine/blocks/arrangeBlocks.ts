// #region Imports

import type { DocumentCanvas, DocumentPaint } from '../DocumentCanvas.js';
import { boxShape, corners, type DocumentCornerSet } from '../DocumentShape.js';
import { EMPTY_LAYOUT, type IBlockLayout, type IDocumentBlock } from './IDocumentBlock.js';

// #endregion

/**
 * Blocks below each other with the same distance.
 *
 * @public
 * @param gap - The distance in pixels.
 * @param children - The blocks in reading order.
 * @returns The block.
 */
export function stackBlock(gap: number, children: ReadonlyArray<IDocumentBlock | null>): IDocumentBlock {
    const blocks = children.filter((child): child is IDocumentBlock => child !== null);
    return {
        layout: (width) =>
            stackLayout(
                gap,
                blocks.map((block) => ({ content: block.layout(width), isKept: block.keepsWithNext === true })).filter(({ content }) => content.height > 0),
            ),
    };
}

interface IStackItem {
    readonly content: IBlockLayout;
    readonly isKept: boolean;
}

function stackLayout(gap: number, items: ReadonlyArray<IStackItem>): IBlockLayout {
    const height = items.reduce((sum, { content }) => sum + content.height, 0) + Math.max(0, items.length - 1) * gap;
    const baseline = items[0]?.content.baseline;
    return {
        height,
        ...(baseline === undefined ? {} : { baseline }),
        paint: (canvas, x, y) => {
            let top = y;
            for (const { content } of items) {
                content.paint(canvas, x, top);
                top += content.height + gap;
            }
        },
        split: (available) => {
            let used = 0;
            let index = 0;
            while (index < items.length && used + items[index]!.content.height <= available) {
                used += items[index]!.content.height + gap;
                index += 1;
            }
            const next = items[index];
            const divided = next?.content.split?.(available - used) ?? null;
            if (next && divided) {
                return [
                    stackLayout(gap, [...items.slice(0, index), { content: divided[0], isKept: false }]),
                    stackLayout(gap, [{ content: divided[1], isKept: next.isKept }, ...items.slice(index + 1)]),
                ];
            }
            // A heading at the end moves on together with its content.
            while (index > 0 && items[index - 1]!.isKept) {
                index -= 1;
            }
            return index === 0 || index === items.length ? null : [stackLayout(gap, items.slice(0, index)), stackLayout(gap, items.slice(index))];
        },
    };
}

/**
 * One of several blocks beside each other.
 *
 * @public
 */
export interface IColumn {
    /**
     * Width in pixels; without one the column takes its share of the rest.
     *
     * @public
     * @readonly
     */
    readonly width?: number;

    /**
     * The part of the free width in relation to the other columns.
     *
     * @public
     * @readonly
     */
    readonly share?: number;

    /**
     * The content.
     *
     * @public
     * @readonly
     */
    readonly block: IDocumentBlock;
}

/**
 * Blocks next to each other. They stay on one page.
 *
 * @public
 * @param gap - The distance in pixels.
 * @param columns - The columns.
 * @param align - The alignment.
 * @returns The block.
 */
export function columnsBlock(gap: number, columns: ReadonlyArray<IColumn>, align: 'top' | 'center' | 'baseline' | 'bottom' = 'top'): IDocumentBlock {
    return {
        layout: (width) => {
            const fixed = columns.reduce((sum, column) => sum + (column.width ?? 0), 0) + (columns.length - 1) * gap;
            const shares = columns.reduce((sum, column) => sum + (column.width === undefined ? (column.share ?? 1) : 0), 0);
            let left = 0;
            const cells = columns.map((column) => {
                const own = column.width ?? ((width - fixed) * (column.share ?? 1)) / shares;
                const cell = { x: left, content: column.block.layout(own) };
                left += own + gap;
                return cell;
            });
            const height = Math.max(0, ...cells.map(({ content }) => content.height));
            const baseline = Math.max(0, ...cells.map(({ content }) => content.baseline ?? 0));
            const offset = (content: IBlockLayout): number =>
                align === 'center'
                    ? (height - content.height) / 2
                    : align === 'bottom'
                      ? height - content.height
                      : align === 'baseline'
                        ? baseline - (content.baseline ?? baseline)
                        : 0;
            return {
                height: Math.max(height, ...cells.map(({ content }) => content.height + offset(content))),
                ...(baseline > 0 ? { baseline } : {}),
                paint: (canvas, x, y) => cells.forEach((cell) => cell.content.paint(canvas, x + cell.x, y + offset(cell.content))),
            };
        },
    };
}

/**
 * Blocks in a grid whose rows stay together. An entry too tall for a row leaves the grid and uses the full width, so that it can continue on the next page.
 *
 * @public
 * @param columnCount - The number of columns.
 * @param columnGap - The distance between the columns.
 * @param rowGap - The distance between the rows.
 * @param children - The blocks in reading order.
 * @param options - Further properties.
 * @returns The block.
 */
export function gridBlock(
    columnCount: number,
    columnGap: number,
    rowGap: number,
    children: ReadonlyArray<IDocumentBlock>,
    options: {
        readonly widths?: ReadonlyArray<number>;
        readonly maximumRowHeight?: number;
        /** A single child takes the whole width instead of leaving the other columns empty. */
        readonly spreadsSingle?: boolean;
    } = {},
): IDocumentBlock {
    return {
        layout: (width) => {
            if (options.spreadsSingle === true && children.length === 1) {
                return children[0]!.layout(width);
            }
            const widths = options.widths ?? Array.from({ length: columnCount }, () => (width - (columnCount - 1) * columnGap) / columnCount);
            const rows: IDocumentBlock[] = [];
            let row: IDocumentBlock[] = [];
            const finish = (): void => {
                if (row.length > 0) {
                    rows.push(
                        columnsBlock(
                            columnGap,
                            row.map((block, index) => ({ block, width: widths[index]! })),
                        ),
                    );
                    row = [];
                }
            };
            for (const child of children) {
                if (child.layout(widths[row.length]!).height > (options.maximumRowHeight ?? 420)) {
                    finish();
                    rows.push(child);
                    continue;
                }
                row.push(child);
                if (row.length === columnCount) {
                    finish();
                }
            }
            finish();
            return stackBlock(rowGap, rows).layout(width);
        },
    };
}

/**
 * The look of a box around a block.
 *
 * @public
 */
export interface IBoxStyle {
    /**
     * The inner distance: top, right, bottom and left.
     *
     * @public
     * @readonly
     */
    readonly padding?: readonly [number, number, number, number];

    /**
     * Fills a shape with a color or a gradient.
     *
     * @public
     * @readonly
     */
    readonly fill?: DocumentPaint;

    /**
     * The radius of every corner.
     *
     * @public
     * @readonly
     */
    readonly radii?: DocumentCornerSet;

    /**
     * The radius of all corners.
     *
     * @public
     * @readonly
     */
    readonly radius?: number;

    /**
     * The line around the box.
     *
     * @public
     * @readonly
     */
    readonly border?: { readonly color: string; readonly width: number };

    /**
     * The upper edge.
     *
     * @public
     * @readonly
     */
    readonly top?: { readonly color: string; readonly width: number };

    /**
     * The lower edge.
     *
     * @public
     * @readonly
     */
    readonly bottom?: { readonly color: string; readonly width: number };

    /**
     * Smallest height; the content then sits in the middle or at the bottom.
     *
     * @public
     * @readonly
     */
    readonly height?: number;

    /**
     * The alignment.
     *
     * @public
     * @readonly
     */
    readonly align?: 'top' | 'center' | 'bottom';
}

/**
 * Surface, frame or rule around a block.
 *
 * @public
 * @param child - The content.
 * @param style - The look.
 * @returns The block.
 */
export function boxBlock(child: IDocumentBlock, style: IBoxStyle): IDocumentBlock {
    const [, right, , left] = style.padding ?? [0, 0, 0, 0];
    return {
        ...(child.keepsWithNext === true ? { keepsWithNext: true } : {}),
        layout: (width) => boxLayout(child.layout(width - left - right), style, width),
    };
}

function boxLayout(content: IBlockLayout, style: IBoxStyle, width: number): IBlockLayout {
    const [top, , bottom, left] = style.padding ?? [0, 0, 0, 0];
    const ruleTop = style.top?.width ?? 0;
    const ruleBottom = style.bottom?.width ?? 0;
    const natural = ruleTop + top + content.height + bottom + ruleBottom;
    const height = Math.max(natural, style.height ?? 0);
    const offset = style.align === 'center' ? (height - natural) / 2 : style.align === 'bottom' ? height - natural : 0;
    return {
        height,
        ...(content.baseline === undefined ? {} : { baseline: ruleTop + top + offset + content.baseline }),
        paint: (canvas: DocumentCanvas, x: number, y: number) => {
            const radii = style.radii ?? corners(style.radius ?? 0);
            if (style.fill !== undefined) {
                canvas.fill(boxShape(x, y, width, height, radii), style.fill);
            }
            if (style.border) {
                const half = style.border.width / 2;
                canvas.stroke(boxShape(x + half, y + half, width - half * 2, height - half * 2, radii), style.border.color, style.border.width);
            }
            if (style.top) {
                canvas.rect(x, y, width, ruleTop, style.top.color);
            }
            if (style.bottom) {
                canvas.rect(x, y + height - ruleBottom, width, ruleBottom, style.bottom.color);
            }
            content.paint(canvas, x + left, y + ruleTop + top + offset);
        },
        split: (available) => {
            const parts = content.split?.(available - (natural - content.height)) ?? null;
            return parts && [boxLayout(parts[0], style, width), boxLayout(parts[1], style, width)];
        },
    };
}

/**
 * Content that moves to the next page as a whole unless it is too high for that.
 *
 * @public
 * @param child - The content.
 * @param maximumHeight - The largest height in pixels.
 * @returns The block.
 */
export function solidBlock(child: IDocumentBlock, maximumHeight = 420): IDocumentBlock {
    return {
        ...(child.keepsWithNext === true ? { keepsWithNext: true } : {}),
        layout: (width) => {
            const content = child.layout(width);
            return content.height > maximumHeight ? content : { ...content, split: () => null };
        },
    };
}

/**
 * Free drawing of a fixed height.
 *
 * @public
 * @param height - The height in pixels.
 * @param paint - The color or gradient.
 * @returns The block.
 */
export function drawingBlock(height: number, paint: (canvas: DocumentCanvas, x: number, y: number, width: number) => void): IDocumentBlock {
    return {
        layout: (width) => (height <= 0 ? EMPTY_LAYOUT : { height, paint: (canvas, x, y) => paint(canvas, x, y, width) }),
    };
}

/**
 * Lets a text run through two columns of the same height.
 *
 * @public
 * @param gap - The distance in pixels.
 * @param children - The blocks in reading order.
 * @param rule - The color of the line between the columns.
 * @returns The block.
 */
export function twoColumnBlock(gap: number, children: ReadonlyArray<IDocumentBlock>, rule: string): IDocumentBlock {
    return {
        layout: (width) => {
            const own = (width - gap) / 2;
            return twoColumnLayout(stackBlock(0, children).layout(own), own, gap, rule);
        },
    };
}

function twoColumnLayout(content: IBlockLayout, width: number, gap: number, rule: string): IBlockLayout {
    const divide = (height: number): readonly [IBlockLayout, IBlockLayout, IBlockLayout | null] | null => {
        if (content.height <= height) {
            return [content, EMPTY_LAYOUT, null];
        }
        const first = content.split?.(height) ?? null;
        if (!first) {
            return null;
        }
        if (first[1].height <= height) {
            return [first[0], first[1], null];
        }
        const second = first[1].split?.(height) ?? null;
        return second ? [first[0], second[0], second[1]] : [first[0], EMPTY_LAYOUT, first[1]];
    };
    let height = content.height;
    let low = content.height / 2;
    while (height - low > 4) {
        const middle = (height + low) / 2;
        const parts = divide(middle);
        if (parts && parts[2] === null) {
            height = middle;
        } else {
            low = middle;
        }
    }
    const paint =
        (left: IBlockLayout, right: IBlockLayout): IBlockLayout['paint'] =>
        (canvas, x, y) => {
            left.paint(canvas, x, y);
            right.paint(canvas, x + width + gap, y);
            if (right.height > 0) {
                canvas.rect(x + width + gap / 2, y, 1, Math.max(left.height, right.height), rule);
            }
        };
    const whole = divide(height) ?? [content, EMPTY_LAYOUT, null];
    return {
        height: Math.max(whole[0].height, whole[1].height),
        paint: paint(whole[0], whole[1]),
        split: (available) => {
            const parts = divide(available);
            return parts?.[2] ? [{ height: available, paint: paint(parts[0], parts[1]) }, twoColumnLayout(parts[2], width, gap, rule)] : null;
        },
    };
}
