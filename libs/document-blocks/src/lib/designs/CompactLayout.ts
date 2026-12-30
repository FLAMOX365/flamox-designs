// #region Imports

import type { DocumentPart, IDocumentFact, IDocumentPayment, IDocumentSection, IDocumentSignature } from '@flamox365/document-model';
import { boxBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape, corners } from '../engine/DocumentShape.js';
import type { IDocumentArea, IFooterPlace } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';
import { equalRowsBlock, type IDocumentTile } from './equalRowsBlock.js';

// #endregion

const left = 76;
const fullWidth = 642;
const inset = 18;
const tileLeft = 452;
const tileWidth = 266;
const tileTop = 84;
const tileBottom = 346;
const tileGap = 10;
const factHeight = 72;

/**
 * The design `compact`: a white head above a line in the main color, below it facts, total and areas as tiles.
 *
 * @public
 */
export class CompactLayout extends DesignLayout {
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
    protected readonly tableMode = 'CARD';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'TILE';

    /**
     * The width of the total.
     *
     * @protected
     * @readonly
     */
    protected override readonly totalsWidth = 322;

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
        return { x: 94, width: 606, y: 1030, hasRule: false, numberY: 1011 };
    }

    /** The height of the tile with the total. */
    private get totalHeight(): number {
        return this.picture ? 70 : 90;
    }

    /** The upper edge of the tiles with facts. */
    private get factsTop(): number {
        return tileTop + (this.picture ? 96 + tileGap : 0) + (this.content.total ? this.totalHeight + tileGap : 0);
    }

    /** How many facts have a tile in the head. */
    private get tileCount(): number {
        return Math.floor((tileBottom + tileGap - this.factsTop) / (factHeight + tileGap)) * 2;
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
        return { x: left, top: pageIndex === 0 && this.isLetter ? 368 : 72, bottom: 998, width: fullWidth };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { content, style } = this;
        const radii = corners(style.radius);
        this.drawBand(canvas);
        this.put(canvas, this.display(this.reference, 21, 30, { align: 'right', isFitted: true }), 330, 14, 388);
        this.drawAddress(canvas);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(tileLeft, tileTop, tileWidth, 96, radii));
        }
        if (content.total) {
            const top = this.factsTop - tileGap - this.totalHeight;
            canvas.fill(boxShape(tileLeft, top, tileWidth, this.totalHeight, radii), style.fill);
            this.put(canvas, this.tileFact(content.total, 26, this.totalHeight, style.onFill, style.onFill), tileLeft, top, tileWidth);
        }
        const own = (tileWidth - tileGap) / 2;
        content.facts.slice(0, this.tileCount).forEach((fact, index) => {
            const x = tileLeft + (index % 2) * (own + tileGap);
            const y = this.factsTop + Math.floor(index / 2) * (factHeight + tileGap);
            canvas.fill(boxShape(x, y, own, factHeight, radii), style.tint);
            this.put(canvas, this.tileFact(fact, 14, factHeight), x, y, own);
        });
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { style } = this;
        canvas.rect(0, 40, 794, 4, style.strong);
        const look = { role: 'strong', color: style.emphasis } as const;
        this.put(canvas, this.text(this.reference, 13, 18, { ...look, isFitted: true }), 94, 13, 440);
        this.put(canvas, this.text(this.content.date, 13, 18, { ...look, align: 'right' }), 544, 13, 156);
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
        const radii = corners(style.radius);
        const width = tileWidth - inset * 2;
        this.drawBand(canvas);
        this.drawAddress(canvas);
        canvas.fill(boxShape(tileLeft, tileTop, tileWidth, 330, radii), style.fill);
        const title = [this.labels.coverLead, content.title].map((text) => this.display(text, 48, 52, { color: style.onFill, isFitted: true }));
        this.put(canvas, stackBlock(0, title), tileLeft + inset, tileTop + 24, width);
        const project = this.text(cover.project, 15, 22, { keepsWords: true, role: 'strong', color: style.onFill }).layout(width);
        project.paint(canvas, tileLeft + inset, tileTop + 306 - project.height);
        const shape = boxShape(left, 434, fullWidth, 500, radii);
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape);
        } else {
            canvas.fill(shape, style.tint);
        }
        const own = (fullWidth - tileGap * 2) / 3;
        cover.facts.slice(0, 3).forEach((fact, index) => {
            const x = left + index * (own + tileGap);
            canvas.fill(boxShape(x, 944, own, 110, radii), style.tint);
            this.put(canvas, this.tileFact(fact, 16, 110), x, 944, own);
        });
        const others = cover.facts.slice(3);
        if (others.length > 0) {
            this.put(canvas, this.factLine(others), left + inset, 1068, fullWidth - inset * 2);
        }
    }

    /**
     * Creates the beginning of the letter. Facts without a tile follow in one line.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const others = this.content.facts.slice(this.tileCount);
        return [this.inset(this.salutation()), ...(others.length === 0 ? [] : [this.inset(this.factLine(others))])];
    }

    /**
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected override plainTitle(): IDocumentBlock {
        return this.inset(super.plainTitle());
    }

    /**
     * Creates the facts of a document without an address.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected override plainFacts(): IDocumentBlock[] {
        return super.plainFacts().map((block) => this.inset(block));
    }

    /**
     * Creates one part of the content. Plain texts line up with the texts on the tiles.
     *
     * @protected
     * @param part - The part.
     * @returns The blocks in reading order.
     */
    protected override part(part: DocumentPart): IDocumentBlock[] {
        const blocks = super.part(part);
        return ['TEXT', 'HEADING', 'CLOSING', 'NOTICE', 'TERMS'].includes(part.type) ? blocks.map((block) => this.inset(block)) : blocks;
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return this.sectionGrid(sections, tileGap, tileGap, this.tileBox(14));
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        const { line, radius } = this.style;
        return boxBlock(super.paymentBlock(payment), { border: { color: line, width: 1 }, padding: [16, inset, 16, inset], radius });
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
        const { radius, strong } = this.style;
        return boxBlock(super.acceptanceBlock(heading, text, signature), {
            border: { color: strong, width: 1.5 },
            padding: [20, inset, 18, inset],
            radius,
        });
    }

    /**
     * Creates the optional areas as tiles. The steps stand on the main color.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const { fill, onFill } = this.style;
        const tiles = areas.map(({ key, heading, body }): IDocumentTile => {
            if (key !== 'STEPS') return { block: stackBlock(9, [this.heading(heading, 17), body]), box: this.tileBox(22) };
            return { block: stackBlock(9, [this.heading(heading, 17, onFill), this.stepsOnFill()]), box: { ...this.tileBox(22), fill } };
        });
        return [equalRowsBlock(this.spaced(tileGap), tiles)];
    }

    private drawBand(canvas: DocumentCanvas): void {
        // As on the website the head is white with a strong line in the main color.
        canvas.rect(0, 58, 794, 4, this.style.strong);
        this.drawLogo(canvas, 94, 14, 150, 32);
    }

    private tileBox(vertical: number): IBoxStyle {
        return { fill: this.style.tint, padding: [vertical, inset, vertical, inset], radius: this.style.radius };
    }

    private tileFact(
        { label, value }: IDocumentFact,
        size: number,
        height: number,
        color: string = this.style.emphasis,
        labelColor: string = this.style.secondText,
    ): IDocumentBlock {
        return boxBlock(
            stackBlock(0, [
                this.text(label, 11.5, 16, { color: labelColor, isFitted: true }),
                this.text(value, size, size + 6, { role: 'strong', color, spacing: -0.2, isFitted: true, minimumFit: 0.8 }),
            ]),
            { height, align: 'center', padding: [0, 14, 0, inset] },
        );
    }

    private inset(block: IDocumentBlock): IDocumentBlock {
        return boxBlock(block, { padding: [0, inset, 0, inset] });
    }

    // #endregion
}
