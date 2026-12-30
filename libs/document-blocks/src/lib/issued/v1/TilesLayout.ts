// #region Imports

import type { DocumentPart, IDocumentFact, IDocumentPayment, IDocumentSection, IDocumentSignature } from '@flamox365/document-model';
import { boxBlock, columnsBlock, gridBlock, stackBlock, type IBoxStyle } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, corners } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea, type IFooterPlace } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const TILES_TRAITS: IIssuedLayoutTraits = {
    typeface: 'JAKARTA',
    ink: '#1A1C22',
    mute: '#525863',
    line: '#DDE0E6',
    fontSize: 13,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 18, ROUND: 28 },
};

const TILE = '#F2F3F6';
const LEFT = 76;
const WIDTH = 642;
const INSET = 18;

/**
 * Every part of the document lies on its own tile.
 *
 * @public
 */
export class TilesLayout extends DocumentLayout {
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
    protected readonly tableMode = 'CARD';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'TILE';

    /**
     * The width of the total in pixels.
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
        return { x: LEFT, top: pageIndex === 0 && this.isLetter ? 368 : 108, bottom: 998, width: WIDTH };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { style, content } = this;
        const radii = corners(style.radius);
        canvas.fill(boxShape(LEFT, 32, WIDTH, 112, radii), TILE);
        this.drawLogo(canvas, LEFT + INSET, 56, 200, 64, true);
        this.put(
            canvas,
            boxBlock(
                stackBlock(0, [
                    this.text(content.title, 34, 38, {
                        role: 'display',
                        spacing: -1.2,
                        align: 'right',
                        isFitted: true,
                    }),
                    content.number === null ? null : this.text(content.number, 13, 19, { role: 'strong', color: style.mute, align: 'right' }),
                ]),
                { height: 112, align: 'center' },
            ),
            LEFT + 240,
            32,
            WIDTH - 240 - INSET,
        );
        this.drawAddress(canvas);
        const facts = content.total === null ? content.facts : content.facts.slice(0, 2);
        if (content.total) {
            canvas.fill(boxShape(452, 154, 266, 100, radii), style.fill);
            this.put(canvas, this.tileFact(content.total, 28, 100, style.onFill), 452, 154, 266);
        } else if (this.picture) {
            canvas.cover(this.picture, boxShape(452, 154, 266, 100, radii));
        }
        const top = content.total !== null || this.picture ? 264 : 174;
        facts.slice(0, top === 264 ? 2 : 4).forEach((fact, index) => {
            const x = 452 + (index % 2) * 138;
            const y = top + Math.floor(index / 2) * 90;
            canvas.fill(boxShape(x, y, 128, 80, radii), TILE);
            this.put(canvas, this.tileFact(fact, 14, 80), x, y, 128);
        });
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        canvas.fill(boxShape(LEFT, 32, WIDTH, 56, corners(this.style.radius)), TILE);
        this.drawLogo(canvas, LEFT + INSET, 44, 140, 32, true);
        this.put(canvas, this.text(this.reference, 13, 18, { role: 'strong', align: 'right' }), LEFT + 180, 51, WIDTH - 180 - INSET);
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
        const radii = corners(style.radius);
        canvas.fill(boxShape(LEFT, 32, WIDTH, 112, radii), TILE);
        this.drawLogo(canvas, LEFT + INSET, 52, 240, 72, true);
        this.drawAddress(canvas);
        canvas.fill(boxShape(452, 154, 266, 330, radii), style.fill);
        const title = { role: 'display', spacing: -2, color: style.onFill, isFitted: true } as const;
        this.put(canvas, stackBlock(0, [this.text(this.labels.coverLead, 50, 52, title), this.text(content.title, 50, 52, title)]), 470, 178, 230);
        const project = this.text(cover.project, 15, 22, {
            keepsWords: true,
            role: 'strong',
            color: style.onFill,
        }).layout(230);
        project.paint(canvas, 470, 460 - project.height);
        const contact = content.contact;
        if (contact) {
            canvas.fill(boxShape(LEFT, 364, 366, 120, radii), TILE);
            this.put(canvas, boxBlock(this.contactBody(76), { height: 120, align: 'center', padding: [0, INSET, 0, INSET] }), LEFT, 364, 366);
        }
        const shape = boxShape(LEFT, 494, WIDTH, 430, corners(style.radius));
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape);
        } else {
            canvas.fill(shape, style.tint);
        }
        cover.facts.slice(0, 3).forEach((fact, index) => {
            const x = LEFT + index * 217.3;
            canvas.fill(boxShape(x, 934, 207.3, 120, radii), TILE);
            this.put(
                canvas,
                boxBlock(this.fact(fact, { size: 16 }), {
                    height: 120,
                    align: 'bottom',
                    padding: [INSET, INSET, INSET, INSET],
                }),
                x,
                934,
                207.3,
            );
        });
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const { content } = this;
        // Facts that found no tile in the head follow in one line.
        const others = content.total === null ? [] : content.facts.slice(2);
        return [this.inset(this.salutation()), ...(others.length === 0 ? [] : [this.inset(this.factLine(others))])];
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
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected override plainTitle(): IDocumentBlock {
        return { ...this.inset(super.plainTitle()), keepsWithNext: true };
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: ReadonlyArray<IDocumentSection>): IDocumentBlock[] {
        const box: IBoxStyle = { fill: TILE, padding: [14, INSET, 14, INSET], radius: this.style.radius };
        return [
            gridBlock(
                2,
                10,
                10,
                sections.map((section) => this.section(section, box)),
                { maximumRowHeight: 230, spreadsSingle: true },
            ),
        ];
    }

    /**
     * Creates one part of the content.
     *
     * @protected
     * @param part - The part.
     * @returns The blocks in reading order.
     */
    protected override part(part: DocumentPart): IDocumentBlock[] {
        const blocks = super.part(part);
        return part.type === 'TEXT' || part.type === 'HEADING' || part.type === 'CLOSING' || part.type === 'NOTICE' || part.type === 'TERMS'
            ? blocks.map((block) => this.inset(block))
            : blocks;
    }

    /**
     * Creates the payment code with its text.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return boxBlock(super.paymentBlock(payment), {
            fill: this.style.isPrintFriendly ? '#FFFFFF' : TILE,
            padding: [16, INSET, 16, INSET],
            radius: this.style.radius,
            ...(this.style.isPrintFriendly ? { border: { color: this.style.line, width: 1 } } : {}),
        });
    }

    /**
     * Creates the field for the signature of the recipient.
     *
     * @protected
     * @param heading - The heading.
     * @param text - The text.
     * @param signature - The signature.
     * @returns The block.
     */
    protected override acceptanceBlock(heading: string, text: string | null, signature: IDocumentSignature): IDocumentBlock {
        return boxBlock(super.acceptanceBlock(heading, text, signature), {
            border: { color: this.style.ink, width: 1.5 },
            padding: [20, INSET, 18, INSET],
            radius: this.style.radius,
        });
    }

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        const { style } = this;
        const tiles = areas.map((area) => {
            const isFilled = area.key === 'STEPS';
            const body = isFilled
                ? this.stepsBody({
                      text: style.onFill,
                      fill: style.onFill,
                      number: style.isPrintFriendly ? style.tint : style.strong,
                  })
                : area.body;
            return {
                content: stackBlock(9, [this.heading(area.heading, 17, isFilled ? style.onFill : undefined), body]),
                fill: isFilled ? style.fill : TILE,
            };
        });
        const rows: IDocumentBlock[] = [];
        for (let index = 0; index < tiles.length; index += 2) {
            rows.push(this.tileRow(tiles.slice(index, index + 2)));
        }
        return [stackBlock(10, rows)];
    }

    /** Tiles of one row share their height. */
    private tileRow(tiles: ReadonlyArray<{ content: IDocumentBlock; fill: IBoxStyle['fill'] }>): IDocumentBlock {
        return {
            layout: (width) => {
                const own = (width - (tiles.length - 1) * 10) / tiles.length;
                const height = Math.max(...tiles.map((tile) => tile.content.layout(own - INSET * 2).height)) + 44;
                return columnsBlock(
                    10,
                    tiles.map((tile) => ({
                        block: boxBlock(tile.content, {
                            ...(tile.fill === undefined ? {} : { fill: tile.fill }),
                            padding: [22, INSET, 22, INSET],
                            radius: this.style.radius,
                            height,
                        }),
                    })),
                ).layout(width);
            },
        };
    }

    private tileFact(fact: IDocumentFact, size: number, height: number, color?: string): IDocumentBlock {
        const ink = color ?? this.style.ink;
        return boxBlock(
            stackBlock(0, [
                this.text(fact.label, 11.5, 16, { color: ink, isFitted: true }),
                this.text(fact.value, size, size + 6, {
                    role: 'strong',
                    color: ink,
                    spacing: -0.2,
                    isFitted: true,
                    minimumFit: 0.8,
                }),
            ]),
            { height, align: 'center', padding: [0, 14, 0, INSET] },
        );
    }

    private inset(block: IDocumentBlock): IDocumentBlock {
        return boxBlock(block, { padding: [0, INSET, 0, INSET] });
    }

    // #endregion
}
