// #region Imports

import { create as createQrCode } from 'qrcode';
import { drawingBlock } from './blocks/arrangeBlocks.js';
import type { IDocumentBlock } from './blocks/IDocumentBlock.js';
import { boxShape, corners } from './DocumentShape.js';

// #endregion

/**
 * QR code on a white surface, so that it stays readable on every color.
 *
 * @public
 * @param payload - The text of the code.
 * @param size - The size in pixels.
 * @param padding - The white border in pixels.
 * @param radius - The radius in pixels.
 * @returns The block.
 */
export function qrBlock(payload: string, size: number, padding = 0, radius = 0): IDocumentBlock {
    const { data, size: count } = createQrCode(payload, { errorCorrectionLevel: 'M' }).modules;
    const module = size / count;
    return drawingBlock(size + padding * 2, (canvas, x, y) => {
        if (padding > 0) {
            canvas.fill(boxShape(x, y, size + padding * 2, size + padding * 2, corners(radius)), '#FFFFFF');
        }
        for (let row = 0; row < count; row += 1) {
            let start = -1;
            for (let column = 0; column <= count; column += 1) {
                const isDark = column < count && data[row * count + column] === 1;
                if (isDark && start < 0) {
                    start = column;
                } else if (!isDark && start >= 0) {
                    canvas.rect(x + padding + start * module, y + padding + row * module, (column - start) * module, module + 0.05, '#000000');
                    start = -1;
                }
            }
        }
    });
}
