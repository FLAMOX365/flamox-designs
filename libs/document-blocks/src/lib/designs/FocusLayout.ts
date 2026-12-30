// #region Imports

import type { DocumentPart, IDocumentFact, IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, columnsBlock, gridBlock, stackBlock } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape, corners } from '../engine/DocumentShape.js';
import type { IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';

// #endregion

/**
 * The design `focus`: much white space, a restrained head and one picture with round corners.
 *
 * @public
 */
export class FocusLayout extends DesignLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = this.spaced(24);

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected readonly tableMode = 'AIR';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'THIN';

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * Whether the head introduces the contact. The setting of the contact decides.
     *
     * @protected
     * @readonly
     */
    protected override get showsContactInHead(): boolean {
        return this.design.settings.showContact && this.content.contact !== null;
    }

    /** The facts that the head does not already show with the contact. */
    private get headFacts(): readonly IDocumentFact[] {
        const { contact, facts } = this.content;
        if (contact === null || !this.showsContactInHead) return facts;
        const known: readonly (string | null)[] = [contact.name, contact.phone, contact.email];
        return facts.filter(({ value }) => !known.includes(value));
    }

    /** How many facts have room in the head. */
    private get headFactCount(): number {
        return this.showsContactInHead ? 2 : 4;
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 372 : 112, bottom: 988, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        this.drawLogo(canvas, 94, 54, 200, 56);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(422, 48, 296, 120, corners(this.style.radius)));
        }
        this.drawAddress(canvas);
        if (this.showsContactInHead) {
            this.put(canvas, this.contactBody(84), 422, 190, 296);
        }
        const facts = this.headFacts.slice(0, this.headFactCount).map((fact) => this.fact(fact, { size: 13 }));
        this.put(canvas, gridBlock(2, 16, 10, facts), 422, this.showsContactInHead ? 296 : 190, 296);
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        this.drawLogo(canvas, 94, 40, 140, 34);
        this.put(canvas, this.text(this.reference, 12.5, 18, { color: this.style.mute, align: 'right' }), 300, 48, 418);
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
        this.drawLogo(canvas, 94, 54, 200, 56);
        this.drawAddress(canvas);
        this.put(canvas, this.display(`${this.labels.coverLead} ${content.title}`, 68, 76, { isFitted: true, align: 'center' }), 94, 440, 624);
        this.put(canvas, this.text(cover.project, 20, 30, { color: style.mute, align: 'center' }), 146, 530, 520);
        const shape = boxShape(94, 650, 624, 340, corners(style.radius * 1.6));
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape);
        } else {
            canvas.fill(shape, style.fill);
        }
        this.put(canvas, this.factLine(cover.facts), 94, 1040, 624);
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const { salutation, introduction } = this.content;
        const others = this.headFacts.slice(this.headFactCount);
        const texts = [salutation, ...introduction].filter((text): text is string => text !== null && text.trim() !== '');
        return [
            this.numberedTitle(42, 48, 16),
            ...(others.length === 0 ? [] : [this.factLine(others)]),
            stackBlock(
                8,
                texts.map((text) => this.text(text, 15.5, 24)),
            ),
        ];
    }

    /**
     * Creates the payment code beside the total.
     *
     * @protected
     * @param totals - The amounts.
     * @param payment - The transfer.
     * @returns The blocks in reading order.
     */
    protected override totalsAndPayment(totals: Extract<DocumentPart, { type: 'TOTALS' }>, payment: IDocumentPayment): IDocumentBlock[] {
        if (!this.design.settings.showPaymentCode) return super.totalsAndPayment(totals, payment);
        return [
            columnsBlock(32, [{ block: this.compactPayment(payment, 84) }, { width: this.totalsWidth, block: this.totalsColumn(totals.rows, totals.total) }]),
        ];
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return this.sectionGrid(sections, 36, 22);
    }

    /**
     * Creates the optional areas. The words of customers stand on a tinted ground.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const { radius, strong, tint } = this.style;
        const reputation = areas.find(({ key }) => key === 'REPUTATION');
        const others = areas.filter((area) => area !== reputation);
        const blocks: IDocumentBlock[] = [];
        if (reputation) {
            blocks.push(boxBlock(this.quoteBody(reputation, 22, 18), { fill: tint, padding: [28, 32, 28, 32], radius }));
        }
        if (others.length > 0) {
            const box = { top: { color: strong, width: 1 }, padding: [14, 0, 0, 0] } as const;
            blocks.push(
                gridBlock(
                    2,
                    36,
                    this.spaced(32),
                    others.map(({ heading, body }) => boxBlock(stackBlock(9, [this.heading(heading, 16.5), body]), box)),
                ),
            );
        }
        return blocks;
    }

    // #endregion
}
