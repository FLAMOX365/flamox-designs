// #region Imports

import type { IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, drawingBlock, gridBlock, solidBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape, corners } from '../engine/DocumentShape.js';
import type { IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';

// #endregion

/**
 * The design `classic`: the title at the left, the picture at the right, a short line in the second color and rows that are tinted in turn.
 *
 * @public
 */
export class ClassicLayout extends DesignLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = this.spaced(18);

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected readonly tableMode = 'LINE';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'RULE';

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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 366 : 104, bottom: 996, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        this.drawLogo(canvas, 94, 50, 200, 60);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(440, 50, 278, 196, corners(this.style.radius)));
        }
        this.drawAddress(canvas);
        const facts = this.content.facts.map((fact) => this.fact(fact, { size: 13 }));
        this.put(canvas, gridBlock(2, 18, 10, facts), 440, this.picture ? 262 : 186, 278);
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        this.drawLogo(canvas, 94, 38, 140, 34);
        this.put(canvas, this.text(this.reference, 12, 18, { role: 'strong', color: this.style.mute, align: 'right' }), 300, 46, 418);
    }

    /**
     * Draws the cover page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawCover(canvas: DocumentCanvas): void {
        const { content, style } = this;
        const cover = content.cover!;
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        const shape = boxShape(440, 384, 278, 620, corners(style.radius));
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape);
        } else {
            canvas.fill(shape, style.fill);
        }
        const title = [this.labels.coverLead, content.title].map((text) => this.display(text, 68, 74, { isFitted: true }));
        const text = this.text(cover.project, 20, 30, { color: style.mute, keepsWords: true });
        this.put(canvas, stackBlock(22, [stackBlock(0, title), this.shortLine(), text]), 94, 384, 316);
        const facts = cover.facts.map((fact) => this.fact(fact));
        this.put(canvas, stackBlock(13, facts), 94, 860, 316);
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [stackBlock(10, [this.numberedTitle(46, 52, 16), this.shortLine()]), this.salutation()];
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return [
            stackBlock(
                0,
                sections.map((section, index) => this.section(section, this.row(index % 2 === 0))),
            ),
        ];
    }

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const rows = areas.map(({ key, heading, body }, index) => {
            const content = stackBlock(9, [this.heading(heading, 17), key === 'REPUTATION' ? this.marked(body) : body]);
            return solidBlock(boxBlock(content, this.row(index % 2 === 0)));
        });
        return [stackBlock(0, rows)];
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        const rule = { color: this.style.line, width: 1 };
        return boxBlock(super.paymentBlock(payment), { top: rule, bottom: rule, padding: [16, 18, 16, 18] });
    }

    private row(isTinted: boolean): IBoxStyle {
        const { radius, tint } = this.style;
        const vertical = this.spaced(16);
        return { padding: [vertical, 18, vertical, 18], radius, ...(isTinted ? { fill: tint } : {}) };
    }

    private shortLine(): IDocumentBlock {
        return drawingBlock(4, (canvas, x, y) => canvas.rect(x, y, 56, 4, this.style.secondRule));
    }

    /** The words of a customer beside a line in the second color. */
    private marked(block: IDocumentBlock): IDocumentBlock {
        return {
            layout: (width) => {
                const { height, paint } = block.layout(width - 20);
                return {
                    height,
                    paint: (canvas, x, y) => {
                        canvas.rect(x, y, 2, height, this.style.secondRule);
                        paint(canvas, x + 20, y);
                    },
                };
            },
        };
    }

    // #endregion
}
