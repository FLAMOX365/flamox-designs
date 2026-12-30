// #region Imports

import type { DocumentCanvas, DocumentPaint } from '../DocumentCanvas.js';
import { boxShape, corners, cornersOf } from '../DocumentShape.js';
import type { ITextStyle, Typesetter } from '../Typesetter.js';
import type { IBlockLayout, IDocumentBlock } from './IDocumentBlock.js';
import { textBlock } from './textBlock.js';

// #endregion

/** A row up to this height moves to the next page as a whole. */
const COMPACT_ROW = 140;

/**
 * Drawing of head and rows.
 *
 * @public
 */
export type TableMode = 'LINE' | 'FILL' | 'CARD' | 'SERIF' | 'AIR' | 'SOFT';

/**
 * A column of a table.
 *
 * @public
 */
export interface ITableColumn {
    /**
     * The title of the column.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * Width without the padding; the columns without a width divide the rest.
     *
     * @public
     * @readonly
     */
    readonly width?: number;

    /**
     * Part of that rest in relation to the other columns without a width.
     *
     * @public
     * @readonly
     */
    readonly share?: number;

    /**
     * Space a column without a width needs at least, so that its amounts stay on one line.
     *
     * @public
     * @readonly
     */
    readonly minimum?: number;

    /**
     * The alignment.
     *
     * @public
     * @readonly
     */
    readonly align: 'left' | 'right';
}

/**
 * A row of a table.
 *
 * @public
 */
export interface ITableRow {
    /**
     * The cells in the order of the columns.
     *
     * @public
     * @readonly
     */
    readonly cells: ReadonlyArray<IDocumentBlock>;

    /**
     * Amount in cents that a page break carries over; `null` when the table has no amounts.
     *
     * @public
     * @readonly
     */
    readonly amount: number | null;
}

/**
 * The look of a table.
 *
 * @public
 */
export interface ITableStyle {
    /**
     * The drawing of head and rows.
     *
     * @public
     * @readonly
     */
    readonly mode: TableMode;

    /**
     * The look of the titles.
     *
     * @public
     * @readonly
     */
    readonly head: ITextStyle;

    /**
     * The surface of the head.
     *
     * @public
     * @readonly
     */
    readonly headFill: DocumentPaint | null;

    /**
     * The line below the head.
     *
     * @public
     * @readonly
     */
    readonly headRule: { readonly color: string; readonly width: number } | null;

    /**
     * The color of the lines between the rows.
     *
     * @public
     * @readonly
     */
    readonly rule: string;

    /**
     * The surface of tinted rows.
     *
     * @public
     * @readonly
     */
    readonly stripe: string;

    /**
     * The radius of all corners.
     *
     * @public
     * @readonly
     */
    readonly radius: number;

    /**
     * The look of the amount carried over.
     *
     * @public
     * @readonly
     */
    readonly carry: ITextStyle;

    /**
     * Formats an amount in cents.
     *
     * @public
     * @readonly
     */
    readonly formatAmount: (cents: number) => string;

    /**
     * Factor for the space above and below the texts of a row.
     *
     * @public
     * @readonly
     */
    readonly rowSpacing: number;

    /**
     * Labels the amount that comes from a page.
     *
     * @public
     * @readonly
     */
    readonly carriedFrom: (page: number) => string;

    /**
     * Labels the amount that continues on a page.
     *
     * @public
     * @readonly
     */
    readonly carriedTo: (page: number) => string;
}

interface IPadding {
    readonly vertical: number;
    readonly inner: number;
    readonly edge: number;
}

const PADDINGS: Readonly<Record<TableMode, IPadding>> = {
    LINE: { vertical: 9, inner: 0, edge: 0 },
    FILL: { vertical: 9, inner: 8, edge: 10 },
    CARD: { vertical: 10, inner: 8, edge: 17 },
    SERIF: { vertical: 11, inner: 0, edge: 0 },
    AIR: { vertical: 12, inner: 0, edge: 0 },
    SOFT: { vertical: 10, inner: 8, edge: 18 },
};
/** Distance that separates columns without padding. */
const PLAIN_COLUMN_GAP = 12;
const SOFT_ROW_GAP = 6;
const CARRY_GAP = 12;
/** Rows that would be divided for less than this move on instead. */
const MINIMUM_ROW_PART = 120;

function rowPadding({ mode, rowSpacing }: ITableStyle): number {
    return PADDINGS[mode].vertical * rowSpacing;
}

/**
 * Horizontal distance between the table edge and its first and last text.
 *
 * @public
 * @param mode - The drawing of the table.
 * @returns The distance in pixels.
 */
export function tableEdge(mode: TableMode): number {
    return PADDINGS[mode].edge;
}

interface ICell {
    readonly x: number;
    readonly content: IBlockLayout;
}
interface IRow {
    readonly cells: ReadonlyArray<ICell>;
    readonly amount: number | null;
    readonly height: number;
    readonly baseline: number;
}
interface ITable {
    readonly type: Typesetter;
    readonly style: ITableStyle;
    readonly width: number;
    readonly head: IRow;
}

/** Divides the width; what a column needs beyond its share comes from the widest one. */
function columnWidths(columns: ReadonlyArray<ITableColumn>, available: number): number[] {
    const rest = available - columns.reduce((sum, column) => sum + (column.width ?? 0), 0);
    const shares = columns.map((column) => (column.width === undefined ? (column.share ?? 1) : 0));
    const total = shares.reduce((sum, share) => sum + share, 0);
    const widths = columns.map((column, index) => column.width ?? (rest * shares[index]!) / total);
    columns.forEach(({ minimum = 0 }, index) => {
        const missing = minimum - widths[index]!;
        const widest = widths.indexOf(Math.max(...widths));
        if (missing > 0 && widest !== index) {
            widths[index]! += missing;
            widths[widest]! -= missing;
        }
    });
    return widths;
}

/**
 * Table with a repeated head. A page break inside it prints the amount carried over on both pages.
 *
 * @public
 * @param type - Measures the texts.
 * @param columns - The columns.
 * @param rows - The rows.
 * @param style - The look.
 * @returns The block.
 */
export function tableBlock(type: Typesetter, columns: ReadonlyArray<ITableColumn>, rows: ReadonlyArray<ITableRow>, style: ITableStyle): IDocumentBlock {
    return {
        layout: (width) => {
            const padding = PADDINGS[style.mode];
            const gap = padding.inner === 0 ? PLAIN_COLUMN_GAP : 0;
            const inner = columns.map((column, index) => {
                const left = index === 0 ? padding.edge : padding.inner;
                const right = index === columns.length - 1 ? padding.edge : padding.inner;
                return { left, right };
            });
            const used = inner.reduce((sum, cell) => sum + cell.left + cell.right, 0) + (columns.length - 1) * gap;
            const widths = columnWidths(columns, width - used);
            let left = 0;
            const cells = inner.map((cell, index) => {
                const own = widths[index]!;
                const placed = { x: left + cell.left, width: own };
                left += cell.left + own + cell.right + gap;
                return placed;
            });
            const row = (blocks: ReadonlyArray<IDocumentBlock>, amount: number | null, vertical: number): IRow =>
                createRow(
                    blocks.map((block, index) => ({
                        x: cells[index]!.x,
                        content: block.layout(cells[index]!.width),
                    })),
                    amount,
                    vertical,
                );
            const table: ITable = {
                type,
                style,
                width,
                head: row(
                    columns.map((column) => textBlock(type, column.label, style.head, { align: column.align, keepsWords: true })),
                    null,
                    style.mode === 'SOFT' ? 5 * style.rowSpacing : rowPadding(style),
                ),
            };
            return tableLayout(
                table,
                rows.map((entry) => row(entry.cells, entry.amount, rowPadding(style))),
                0,
                null,
            );
        },
    };
}

function createRow(cells: ReadonlyArray<ICell>, amount: number | null, vertical: number): IRow {
    const baseline = Math.max(0, ...cells.map(({ content }) => content.baseline ?? 0));
    const height = Math.max(0, ...cells.map(({ content }) => content.height + baseline - (content.baseline ?? baseline)));
    return { cells, amount, height: height + vertical * 2, baseline: baseline + vertical };
}

function tableLayout(table: ITable, rows: ReadonlyArray<IRow>, start: number, carried: number | null): IBlockLayout {
    const { style, head, width } = table;
    const rowGap = style.mode === 'SOFT' ? SOFT_ROW_GAP : 0;
    const carryHeight = style.carry.leading + CARRY_GAP;
    const carryIn = carried === null ? 0 : carryHeight;
    const rowsHeight = rows.reduce((sum, row) => sum + row.height, 0) + Math.max(0, rows.length - 1) * rowGap;
    const height = carryIn + head.height + rowsHeight;
    return {
        height,
        paint: (canvas, x, y) => {
            if (carried !== null) {
                paintCarry(table, canvas, style.carriedFrom(canvas.pageNumber - 1), carried, x, y);
            }
            paintTable(table, canvas, rows, start, x, y + carryIn);
        },
        split: (available) => {
            const hasAmounts = rows.some((row) => row.amount !== null);
            const room = available - carryIn - head.height - (hasAmounts ? carryHeight : 0);
            let count = 0;
            let used = 0;
            while (count < rows.length - 1 && used + rows[count]!.height <= room) {
                used += rows[count]!.height + rowGap;
                count += 1;
            }
            const parts = count === 0 || room - used > MINIMUM_ROW_PART ? divideRow(rows[count]!, room - used, rowPadding(style)) : null;
            if (count === 0 && parts === null) {
                return null;
            }
            const first = parts ? [...rows.slice(0, count), parts[0]] : rows.slice(0, count);
            const rest = parts ? [parts[1], ...rows.slice(count + 1)] : rows.slice(count);
            const sum = first.reduce((total, row) => total + (row.amount ?? 0), carried ?? 0);
            const body = tableLayout(table, first, start, carried);
            return [
                hasAmounts
                    ? {
                          height: body.height + carryHeight,
                          paint: (canvas, x, y) => {
                              body.paint(canvas, x, y);
                              paintCarry(table, canvas, style.carriedTo(canvas.pageNumber + 1), sum, x, y + body.height + CARRY_GAP);
                          },
                      }
                    : body,
                tableLayout(table, rest, start + first.length, hasAmounts ? sum : null),
            ];
        },
    };
}

/** Continues the text of a row that is higher than the page. Its amounts stay with the first part. */
function divideRow(row: IRow, available: number, vertical: number): readonly [IRow, IRow] | null {
    const room = available - vertical * 2;
    if (row.height <= available || row.height <= COMPACT_ROW || room < 40) {
        return null;
    }
    const cells = row.cells.map((cell) => {
        const offset = row.baseline - vertical - (cell.content.baseline ?? row.baseline - vertical);
        if (cell.content.height + offset <= room) {
            return [cell, { x: cell.x, content: { height: 0, paint: () => undefined } }] as const;
        }
        const parts = cell.content.split?.(room - offset) ?? null;
        return (
            parts &&
            ([
                { x: cell.x, content: parts[0] },
                { x: cell.x, content: parts[1] },
            ] as const)
        );
    });
    if (cells.some((cell) => cell === null)) {
        return null;
    }
    return [
        createRow(
            cells.map((cell) => cell![0]),
            row.amount,
            vertical,
        ),
        createRow(
            cells.map((cell) => cell![1]),
            row.amount === null ? null : 0,
            vertical,
        ),
    ];
}

function paintCarry({ type, style, width }: ITable, canvas: DocumentCanvas, label: string, amount: number, x: number, y: number): void {
    const edge = PADDINGS[style.mode].edge;
    const inner = width - edge * 2;
    textBlock(type, label, style.carry)
        .layout(inner)
        .paint(canvas, x + edge, y);
    textBlock(type, style.formatAmount(amount), style.carry, { align: 'right' })
        .layout(inner)
        .paint(canvas, x + edge, y);
}

function paintTable({ style, head, width }: ITable, canvas: DocumentCanvas, rows: ReadonlyArray<IRow>, start: number, x: number, y: number): void {
    const { mode, radius } = style;
    const rowGap = mode === 'SOFT' ? SOFT_ROW_GAP : 0;
    const total = head.height + rows.reduce((sum, row) => sum + row.height, 0);
    if (style.headFill !== null) {
        const round = mode === 'CARD' ? radius : Math.min(radius, 8);
        canvas.fill(boxShape(x, y, width, head.height, cornersOf(round, round, 0, 0)), style.headFill);
    }
    if (mode === 'SERIF') {
        canvas.rect(x, y, width, 1, style.head.color);
    }
    paintRow(canvas, head, x, y);
    if (style.headRule) {
        canvas.rect(x, y + head.height - style.headRule.width, width, style.headRule.width, style.headRule.color);
    }
    let top = y + head.height;
    rows.forEach((row, index) => {
        const isLast = index === rows.length - 1;
        if (mode === 'SOFT') {
            const left = Math.min(14, radius);
            const right = Math.min(20, radius);
            canvas.fill(boxShape(x, top, width, row.height, cornersOf(left, left, right, right)), style.stripe);
        } else if (mode === 'FILL' && (start + index) % 2 === 1) {
            canvas.rect(x, top, width, row.height, style.stripe);
        }
        paintRow(canvas, row, x, top);
        if (mode !== 'SOFT' && !(mode === 'CARD' && isLast)) {
            canvas.rect(x, top + row.height - 1, width, 1, style.rule);
        }
        top += row.height + rowGap;
    });
    if (mode === 'CARD') {
        canvas.stroke(boxShape(x + 0.5, y + 0.5, width - 1, total - 1, corners(radius)), style.rule, 1);
    }
}

function paintRow(canvas: DocumentCanvas, row: IRow, x: number, y: number): void {
    for (const { x: left, content } of row.cells) {
        content.paint(canvas, x + left, y + row.baseline - (content.baseline ?? row.baseline));
    }
}
