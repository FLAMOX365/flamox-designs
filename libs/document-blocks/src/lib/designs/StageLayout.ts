// #region Imports

import type { IDocumentFact, IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, gridBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import { PAGE_HEIGHT, type DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape } from '../engine/DocumentShape.js';
import type { IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';

// #endregion

const bandHeight = 150;

/** Below the address and the facts of the cover. */
const stageTop = 372;

/** The dark surface of the website behind a picture. */
const NIGHT = '#120b08';

/**
 * The design `stage`: a picture or the main color across the whole width, below it the facts and a large title.
 *
 * @public
 */
export class StageLayout extends DesignLayout {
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
    protected readonly totalsMode = 'BAR';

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
        if (this.picture) {
            canvas.cover(this.picture, boxShape(0, 0, 794, bandHeight));
            this.drawLogoOnPlate(canvas, 94, 36, 180, 50);
        } else {
            canvas.rect(0, 0, 794, bandHeight, this.style.fill);
            this.drawLogoOnFill(canvas, 94, 36, 180, 50, [14, 18]);
        }
        this.drawAddress(canvas);
        this.put(canvas, this.ruledFacts(this.content.facts, 2), 440, 186, 278);
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        canvas.rect(0, 0, 794, 10, this.style.fill);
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
        this.put(canvas, this.ruledFacts(cover.facts, 1), 440, 186, 278);
        const stage = { x: 0, y: stageTop, width: 794, height: PAGE_HEIGHT - stageTop };
        const { picture } = this.images;
        if (picture) {
            canvas.cover(picture, boxShape(stage.x, stage.y, stage.width, stage.height));
            const top = stage.y + stage.height * 0.35;
            canvas.shade({ ...stage, y: top, height: PAGE_HEIGHT - top }, NIGHT, 0.95);
        } else {
            canvas.rect(stage.x, stage.y, stage.width, stage.height, style.fill);
        }
        // As on the website the text stands at the lower edge of the picture.
        const color = picture ? '#ffffff' : style.onFill;
        const text = stackBlock(12, [
            this.display(`${this.labels.coverLead} ${content.title}`, 104, 108, { isFitted: true, color }),
            this.text(cover.project, 21, 30, { color }),
        ]).layout(606);
        text.paint(canvas, 94, PAGE_HEIGHT - 72 - text.height);
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [this.numberedTitle(54, 58, 17), this.salutation()];
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return this.sectionGrid(sections, 28, 22, this.ruled(9));
    }

    /**
     * Creates the optional areas. The steps stand on the main color.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const { style } = this;
        const steps = areas.find(({ key }) => key === 'STEPS');
        const others = areas.filter((area) => area !== steps);
        const blocks: IDocumentBlock[] = [];
        if (steps) {
            const body = stackBlock(10, [this.heading(steps.heading, 17, style.onFill), this.stepsOnFill()]);
            blocks.push(boxBlock(body, { fill: style.fill, padding: [24, 28, 24, 28], radius: style.radius }));
        }
        if (others.length > 0) {
            blocks.push(
                gridBlock(
                    2,
                    28,
                    this.spaced(34),
                    others.map(({ heading, body }) => boxBlock(stackBlock(9, [this.heading(heading, 17), body]), this.ruled(12))),
                ),
            );
        }
        return blocks;
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return boxBlock(super.paymentBlock(payment), this.ruled(12));
    }

    private ruledFacts(facts: readonly IDocumentFact[], columnCount: number): IDocumentBlock {
        return gridBlock(
            columnCount,
            18,
            14,
            facts.map((fact) => boxBlock(this.fact(fact, { label: 11, size: 13 }), this.ruled(7))),
        );
    }

    private ruled(padding: number): IBoxStyle {
        return { top: { color: this.style.emphasis, width: 2 }, padding: [padding, 0, 0, 0] };
    }

    // #endregion
}
