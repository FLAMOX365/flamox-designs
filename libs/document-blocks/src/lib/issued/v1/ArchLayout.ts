// #region Imports

import type { DocumentPart, IDocumentPayment } from '@flamox365/document-model';
import type { PDFImage } from 'pdf-lib';
import { boxBlock, columnsBlock, gridBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, cornersOf, type DocumentCornerSet } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea, type IFooterPlace } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const ARCH_TRAITS: IIssuedLayoutTraits = {
    typeface: 'OUTFIT',
    ink: '#241A18',
    mute: '#62534F',
    line: '#E6D9D4',
    fontSize: 13.5,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 22, ROUND: 30 },
};

const INSET = 18;

/**
 * A gentle curve in the brand color and the picture in an arch.
 *
 * @public
 */
export class ArchLayout extends DocumentLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = 16;

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected readonly tableMode = 'SOFT';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'PILL';

    /**
     * Whether the areas stand on a tinted ground.
     *
     * @protected
     * @readonly
     */
    protected override readonly hasTintedAreas = true;

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * The place of the footer.
     *
     * @protected
     * @readonly
     */
    protected override get footer(): IFooterPlace {
        return { x: 94, width: 624, y: 1026, hasRule: false, numberY: 1007 };
    }

    // #endregion

    // #region Methods

    /**
     * Tells where the content of a page stands.
     *
     * @public
     * @param pageIndex - The index of the page.
     * @returns The area of the content.
     */
    public frame(pageIndex: number): IFlowFrame {
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 366 : 108, bottom: 996, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        canvas.fill(boxShape(0, 0, 794, 128, curve(34)), this.style.fill);
        this.drawLogoOnFill(canvas, 94, 28, 180, 40, [11, 16]);
        if (this.picture) {
            this.drawArch(canvas, this.picture, 508, 28, 210, 316, 9, 26);
        }
        this.drawAddress(canvas);
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { style, content } = this;
        canvas.fill(boxShape(0, 0, 794, 74, curve(24)), style.fill);
        const look = { role: 'strong', color: style.onFill } as const;
        this.put(canvas, this.text(this.reference, 13.5, 18, look), 94, 24, 420);
        this.put(canvas, this.text(content.date, 13.5, 18, { ...look, align: 'right' }), 514, 24, 204);
    }

    /**
     * Draws the cover page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawCover(canvas: DocumentCanvas): void {
        const { style, content } = this;
        const cover = content.cover!;
        canvas.fill(
            boxShape(0, 760, 794, 363, [
                [397, 60],
                [397, 60],
                [0, 0],
                [0, 0],
            ]),
            style.fill,
        );
        this.drawLogo(canvas, 94, 50, 210, 62);
        this.drawAddress(canvas);
        this.put(
            canvas,
            stackBlock(
                9,
                cover.facts.map((fact) => this.fact(fact, { size: 15 })),
            ),
            440,
            186,
            278,
        );
        this.put(
            canvas,
            stackBlock(4, [
                this.text(`${this.labels.coverLead} ${content.title}`, 84, 90, {
                    role: 'display',
                    spacing: -2.6,
                    align: 'center',
                    isFitted: true,
                }),
                this.text(cover.project, 18, 26, { color: style.mute, align: 'center', isBalanced: true }),
            ]),
            60,
            372,
            674,
        );
        if (this.images.picture) {
            this.drawArch(canvas, this.images.picture, 187, 530, 420, 593, 14, 0);
        }
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [
            this.titleLine(50, 54, -1.2, 17),
            boxBlock(
                gridBlock(
                    4,
                    18,
                    6,
                    this.content.facts.map((fact) => this.fact(fact)),
                ),
                { fill: this.style.tint, padding: [11, INSET, 11, INSET], radius: this.style.radius },
            ),
            this.salutation(),
        ];
    }

    /**
     * Creates the total together with the payment code.
     *
     * @protected
     * @param totals - The amounts.
     * @param payment - The transfer.
     * @returns The blocks in reading order.
     */
    protected override totalsAndPayment(totals: Extract<DocumentPart, { type: 'TOTALS' }>, payment: IDocumentPayment): IDocumentBlock[] {
        return this.design.settings.showPaymentCode
            ? [columnsBlock(24, [{ block: this.compactPayment(payment, 84) }, { width: 304, block: this.totalsColumn(totals.rows, totals.total) }], 'center')]
            : super.totalsAndPayment(totals, payment);
    }

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        const card = (area: IDocumentArea): IDocumentBlock => stackBlock(9, [this.heading(area.heading, 17), area.body]);
        const rows: IDocumentBlock[] = [];
        for (let index = 0; index < areas.length; index += 2) {
            const pair = areas.slice(index, index + 2).map(card);
            rows.push({
                layout: (width) => {
                    const own = (width - (pair.length - 1) * 14) / pair.length;
                    const height = Math.max(...pair.map((block) => block.layout(own - INSET * 2).height)) + 44;
                    return columnsBlock(
                        14,
                        pair.map((block) => ({
                            block: boxBlock(block, {
                                fill: this.style.tint,
                                padding: [22, INSET, 22, INSET],
                                radius: this.style.radius === 0 ? 0 : this.style.radius + 6,
                                height,
                            }),
                        })),
                    ).layout(width);
                },
            });
        }
        return [stackBlock(14, rows)];
    }

    /** Picture with a round top and a white frame. */
    private drawArch(canvas: DocumentCanvas, image: PDFImage, x: number, y: number, width: number, height: number, frame: number, bottom: number): void {
        const round = Math.min(bottom, this.style.radius);
        const inner = Math.max(round - frame, 0);
        const top = width / 2;
        canvas.fill(boxShape(x, y, width, height, cornersOf(top, top, round, round)), '#FFFFFF');
        canvas.cover(
            image,
            boxShape(x + frame, y + frame, width - frame * 2, height - frame * 2, cornersOf(top - frame, top - frame, inner, inner)),
            [0.35, 0.5],
        );
    }

    // #endregion
}

/** Lower edge that swings down across the whole page. */
function curve(depth: number): DocumentCornerSet {
    return [
        [0, 0],
        [0, 0],
        [397, depth],
        [397, depth],
    ];
}
