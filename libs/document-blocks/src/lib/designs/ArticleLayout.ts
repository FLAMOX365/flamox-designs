// #region Imports

import type { IDocumentFact, IDocumentPayment, IDocumentSection, IDocumentSignature } from '@flamox365/document-model';
import { boxBlock, columnsBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape, corners } from '../engine/DocumentShape.js';
import type { IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';
import { equalRowsBlock } from './equalRowsBlock.js';

// #endregion

/**
 * The design `article`: a small head, positions with large pictures as far up as possible and thin frames.
 *
 * @public
 */
export class ArticleLayout extends DesignLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = this.spaced(14);

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected readonly tableMode = 'CARD';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'RULE';

    /**
     * The width of the total. It includes the distance of the table to its frame.
     *
     * @protected
     * @readonly
     */
    protected override readonly totalsWidth = 338;

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * The size of the picture beside a position.
     *
     * @protected
     * @readonly
     */
    protected override get productPictureSize(): number {
        return 88;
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 354 : 88, bottom: 996, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { content, style } = this;
        this.drawLogo(canvas, 94, 44, 180, 50);
        const title = stackBlock(0, [
            this.display(content.title, 27, 32, { isFitted: true }),
            content.number === null ? null : this.text(content.number, 14, 20, { role: 'strong', color: style.secondText }),
        ]);
        this.put(canvas, title, 440, 44, 278);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(440, 108, 278, 110, corners(style.radius)));
        }
        this.drawAddress(canvas);
        if (content.facts.length > 0) {
            this.put(canvas, this.framedFacts(content.facts), 440, this.picture ? 228 : 186, 278);
        }
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        this.drawLogo(canvas, 94, 30, 130, 30);
        this.put(canvas, this.text(this.reference, 12, 18, { role: 'strong', color: this.style.mute, align: 'right' }), 300, 36, 418);
        canvas.rect(94, 70, 624, 1, this.style.line);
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
        this.drawLogo(canvas, 94, 44, 200, 60);
        this.drawAddress(canvas);
        if (cover.facts.length > 0) {
            this.put(canvas, this.framedFacts(cover.facts), 440, 186, 278);
        }
        const shape = boxShape(94, 384, 624, 440, corners(style.radius));
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape);
        } else {
            canvas.fill(shape, style.fill);
        }
        const text = stackBlock(8, [
            this.display(`${this.labels.coverLead} ${content.title}`, 52, 58, { isFitted: true }),
            this.text(cover.project, 18, 27, { color: style.mute }),
        ]);
        this.put(canvas, boxBlock(text, { ...this.framed(24, 28), height: 190, align: 'center' }), 94, 844, 624);
    }

    /**
     * Creates the beginning of the letter. The title stands in the head, so the positions follow at once.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [this.salutation()];
    }

    /**
     * Creates the amounts in line with the framed table.
     *
     * @protected
     * @param rows - The amounts above the total.
     * @param total - The total.
     * @returns The block.
     */
    protected override totalsColumn(rows: readonly IDocumentFact[], total: IDocumentFact): IDocumentBlock {
        return boxBlock(super.totalsColumn(rows, total), { padding: [0, this.edge, 0, this.edge] });
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return this.sectionGrid(sections, 12, 12, this.framed(13, 16));
    }

    /**
     * Creates the optional areas in frames.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const box = this.framed(18, 16);
        const tiles = areas.map(({ heading, body }) => ({ block: stackBlock(9, [this.heading(heading, 16), body]), box }));
        return [equalRowsBlock(this.spaced(12), tiles)];
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return boxBlock(super.paymentBlock(payment), this.framed(14, 16));
    }

    /**
     * Creates the field for the signature of the recipient.
     *
     * @protected
     * @param heading - The heading.
     * @param text - The declaration.
     * @param signature - The signature.
     * @returns The block.
     */
    protected override acceptanceBlock(heading: string, text: string | null, signature: IDocumentSignature): IDocumentBlock {
        return boxBlock(super.acceptanceBlock(heading, text, signature), this.framed(16, 16));
    }

    private framedFacts(facts: readonly IDocumentFact[]): IDocumentBlock {
        const lines = facts.map(({ label, value }) =>
            columnsBlock(8, [
                { width: 104, block: this.text(label, 12, 19, { color: this.style.mute, isFitted: true }) },
                { block: this.text(value, 12.5, 19, { role: 'strong', align: 'right', isFitted: true, minimumFit: 0.8 }) },
            ]),
        );
        return boxBlock(stackBlock(2, lines), this.framed(8, 12));
    }

    private framed(vertical: number, horizontal: number): IBoxStyle {
        return { border: { color: this.style.line, width: 1 }, padding: [vertical, horizontal, vertical, horizontal], radius: this.style.radius };
    }

    // #endregion
}
