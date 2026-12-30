// #region Imports

import type { DocumentCanvas } from './DocumentCanvas.js';
import type { IBlockLayout, IDocumentBlock } from './blocks/IDocumentBlock.js';

// #endregion

/**
 * Area of a page that the running content fills.
 *
 * @public
 */
export interface IFlowFrame {
    /**
     * The left edge.
     *
     * @public
     * @readonly
     */
    readonly x: number;

    /**
     * The upper edge.
     *
     * @public
     * @readonly
     */
    readonly top: number;

    /**
     * The lower edge.
     *
     * @public
     * @readonly
     */
    readonly bottom: number;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;
}

interface IPlacement {
    readonly content: IBlockLayout;
    readonly x: number;
    readonly y: number;
}

/**
 * Content of one page in its final position.
 *
 * @public
 */
export type FlowPage = ReadonlyArray<IPlacement>;

/** Heights below this are not worth starting a divisible block for. */
const MINIMUM_START = 40;

/**
 * Distributes blocks over as many pages as they need. Headings stay with their content; a block higher than a whole page is divided, and one that cannot be divided is placed anyway instead of looping forever.
 *
 * @public
 * @param blocks - The blocks in reading order.
 * @param gap - The distance in pixels.
 * @param frameOf - Tells the area of each page.
 * @returns The pages.
 */
export function flowBlocks(blocks: ReadonlyArray<IDocumentBlock>, gap: number, frameOf: (pageIndex: number) => IFlowFrame): FlowPage[] {
    const pages: IPlacement[][] = [[]];
    let frame = frameOf(0);
    let y = frame.top;
    const turn = (): void => {
        pages.push([]);
        frame = frameOf(pages.length - 1);
        y = frame.top;
    };
    const isEmpty = (): boolean => pages.at(-1)!.length === 0;
    const put = (content: IBlockLayout): void => {
        pages.at(-1)!.push({ content, x: frame.x, y });
        y += content.height + gap;
    };
    const layouts = blocks
        .map((block) => ({ block, height: block.layout(frame.width).height }))
        .filter(({ height }) => height > 0)
        .map(({ block }) => block);

    layouts.forEach((block, index) => {
        let content = block.layout(frame.width);
        if (block.keepsWithNext === true && !isEmpty()) {
            const next = layouts[index + 1]?.layout(frame.width);
            const room = frame.bottom - y - content.height - gap;
            if (next && next.height > room && !(room >= MINIMUM_START && next.split?.(room))) {
                turn();
            }
        }
        while (y + content.height > frame.bottom + 0.5) {
            const room = frame.bottom - y;
            const parts = room >= MINIMUM_START || isEmpty() ? (content.split?.(room) ?? null) : null;
            if (parts) {
                put(parts[0]);
                turn();
                content = parts[1];
            } else if (isEmpty()) {
                break;
            } else {
                turn();
            }
        }
        put(content);
    });
    return pages;
}

/**
 * Draws the content of one page.
 *
 * @public
 * @param canvas - The page.
 * @param page - The content of the page.
 */
export function paintFlowPage(canvas: DocumentCanvas, page: FlowPage): void {
    for (const { content, x, y } of page) {
        content.paint(canvas, x, y);
    }
}
