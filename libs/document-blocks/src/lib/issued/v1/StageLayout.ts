// #region Imports

import type { IDocumentFact, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, columnsBlock, gridBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, cornersOf } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const STAGE_TRAITS: IIssuedLayoutTraits = {
    typeface: 'MANROPE',
    ink: '#17191C',
    mute: '#565B63',
    line: '#D5D8DD',
    fontSize: 13,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 10, ROUND: 20 },
};

/**
 * Quiet white page with a picture in the upper corner and a large title. It is also the standard design.
 *
 * @public
 */
export class StageLayout extends DocumentLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = 18;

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
    protected readonly totalsMode = 'PLAIN';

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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 368 : 104, bottom: 996, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        if (this.picture) {
            canvas.cover(this.picture, boxShape(440, 0, 354, 152, cornersOf(0, 0, 0, this.style.radius * 2.8)));
        }
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        this.put(
            canvas,
            gridBlock(
                2,
                18,
                14,
                this.content.facts.map((fact) => this.ruledFact(fact)),
            ),
            440,
            186,
            278,
        );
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
        const cover = this.content.cover!;
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        this.put(
            canvas,
            stackBlock(
                12,
                cover.facts.map((fact) => this.ruledFact(fact)),
            ),
            440,
            186,
            278,
        );
        this.put(canvas, this.text(`${this.labels.coverLead} ${this.content.title}`, 104, 108, { role: 'display', spacing: -5, isFitted: true }), 94, 410, 606);
        this.put(canvas, this.text(cover.project, 21, 30, { color: this.style.mute }), 94, 532, 460);
        if (this.images.picture) {
            canvas.cover(this.images.picture, boxShape(0, 660, 794, 463));
        } else {
            canvas.rect(0, 660, 794, 463, this.style.fill);
        }
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [this.titleLine(54, 58, -2, 17), this.salutation()];
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: ReadonlyArray<IDocumentSection>): IDocumentBlock[] {
        const box = { top: { color: this.style.ink, width: 2 }, padding: [9, 0, 0, 0] } as const;
        return [
            gridBlock(
                2,
                28,
                22,
                sections.map((section) => this.section(section, box)),
                { maximumRowHeight: 210, spreadsSingle: true },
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
    protected override areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        return [
            gridBlock(
                2,
                28,
                34,
                areas.map((area) =>
                    boxBlock(stackBlock(9, [this.heading(area.heading, 17), area.body]), {
                        top: { color: this.style.ink, width: 2 },
                        padding: [12, 0, 0, 0],
                    }),
                ),
            ),
        ];
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: Parameters<DocumentLayout['paymentBlock']>[0]): IDocumentBlock {
        return boxBlock(super.paymentBlock(payment), {
            top: { color: this.style.ink, width: 2 },
            padding: [12, 0, 0, 0],
        });
    }

    private ruledFact(fact: IDocumentFact): IDocumentBlock {
        return boxBlock(columnsBlock(0, [{ block: this.fact(fact, { label: 11, size: 13 }) }]), {
            top: { color: this.style.ink, width: 2 },
            padding: [7, 0, 0, 0],
        });
    }

    // #endregion
}
