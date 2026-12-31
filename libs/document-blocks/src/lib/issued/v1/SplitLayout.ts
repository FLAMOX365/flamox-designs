// #region Imports

import { formatLabel } from '@flamox365/design-model';
import type { DocumentPart, IDocumentFact, IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, solidBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, corners, cornersOf } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const SPLIT_TRAITS: IIssuedLayoutTraits = {
    typeface: 'DM_SANS',
    ink: '#1C1A19',
    mute: '#5A5552',
    line: '#DAD6D3',
    fontSize: 13,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 12, ROUND: 22 },
};

const SIDE = 574;
const SIDE_WIDTH = 220;
const SIDE_TEXT = SIDE_WIDTH - 40;
const PICTURE_HEIGHT = 330;
const LEGAL_BOTTOM = 1078;

/**
 * Facts, total and company details in a tinted side column.
 *
 * @public
 */
export class SplitLayout extends DocumentLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = 20;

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

    /**
     * The width of the total in pixels.
     *
     * @protected
     * @readonly
     */
    protected override readonly totalsWidth = 304;

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * Whether the table of positions needs a narrow form.
     *
     * @protected
     * @readonly
     */
    protected override get isNarrow(): boolean {
        return true;
    }

    private get payment(): IDocumentPayment | null {
        const part = this.content.parts.find((entry) => entry.type === 'PAYMENT');
        return part?.type === 'PAYMENT' && this.design.settings.showPaymentCode && this.isLetter ? part.payment : null;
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 366 : 100, bottom: 1066, width: 446 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { style, content, payment } = this;
        this.drawSide(canvas);
        // The payment code needs the room of the picture.
        const hasBand = !this.isPayment || this.picture !== null;
        if (hasBand) {
            const band = boxShape(SIDE, 0, SIDE_WIDTH, PICTURE_HEIGHT);
            if (this.picture) {
                canvas.cover(this.picture, band);
            } else {
                canvas.fill(band, style.fill);
            }
            canvas.rect(SIDE, PICTURE_HEIGHT - 8, SIDE_WIDTH, 8, style.strong);
        }
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        let y = hasBand ? PICTURE_HEIGHT + 24 : 48;
        if (content.total) {
            canvas.fill(boxShape(SIDE - 22, y, SIDE_WIDTH + 22, 80, cornersOf(style.radius, 0, 0, style.radius)), style.fill);
            this.put(
                canvas,
                boxBlock(
                    stackBlock(0, [
                        this.text(content.total.label, 12, 17, { color: style.onFill }),
                        this.text(content.total.value, 26, 33, {
                            role: 'strong',
                            spacing: -0.6,
                            color: style.onFill,
                            isFitted: true,
                        }),
                    ]),
                    { height: 80, align: 'center' },
                ),
                SIDE + 22,
                y,
                SIDE_TEXT,
            );
            y += 102;
        }
        y += this.put(canvas, this.sideFacts(content.facts), SIDE + 22, y, SIDE_TEXT) + 24;
        if (payment) {
            this.put(canvas, this.compactPayment(payment, 96, true), SIDE + 22, y, SIDE_TEXT);
        }
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { content } = this;
        this.drawSide(canvas);
        this.drawLogo(canvas, 94, 38, 140, 34);
        const facts = [...(content.number === null ? [] : [{ label: content.title, value: content.number }]), ...content.facts];
        this.put(canvas, this.sideFacts(facts), SIDE + 22, 48, SIDE_TEXT);
    }

    /**
     * The side column already shows them on every page.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected override plainFacts(): IDocumentBlock[] {
        return [];
    }

    /**
     * The footer stands in the side column, next to the running content.
     *
     * @protected
     * @returns The distance in pixels.
     */
    protected override footerRise(): number {
        return 0;
    }

    /**
     * Draws the footer.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        const { style, content } = this;
        const legal = stackBlock(
            8,
            content.footer.map((column) => this.footerColumn(column, 9.8, 13.5, style.ink)),
        ).layout(SIDE_TEXT);
        const y = LEGAL_BOTTOM - legal.height;
        canvas.rect(SIDE + 22, y - 12, SIDE_TEXT, 1, this.style.softRule);
        legal.paint(canvas, SIDE + 22, y);
        this.drawPageNumber(canvas, SIDE + 22, 1090, SIDE_TEXT, style.ink, 'left');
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
        const side = boxShape(430, 0, 364, 1123);
        if (this.images.picture) {
            canvas.cover(this.images.picture, side, [0.3, 0.5]);
        } else {
            canvas.fill(side, style.fill);
        }
        this.drawLogo(canvas, 94, 50, 210, 62);
        this.drawAddress(canvas);
        const title = this.type.fit(content.title, this.look(88, 84, { role: 'display', spacing: -4 }), 560);
        const width = Math.max(this.type.width(content.title, title), 150);
        const radius = style.radius + 8;
        canvas.fill(boxShape(0, 420, 94 + width + 40, 226, cornersOf(0, radius, radius, 0)), style.solid);
        const look = { role: 'display', spacing: title.spacing ?? 0, color: style.onSolid } as const;
        this.put(
            canvas,
            stackBlock(0, [this.text(this.intl.cover.lead, title.size, 84, look), this.text(content.title, title.size, 84, look)]),
            94,
            446,
            width + 10,
        );
        this.put(canvas, this.text(cover.project, 20, 29, { keepsWords: true }), 94, 690, 300);
        this.put(canvas, this.sideFacts(cover.facts), 94, 880, 300);
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const { content, style } = this;
        return [
            stackBlock(0, [
                this.text(content.title, 50, 54, { role: 'display', spacing: -1.8, isFitted: true }),
                content.number === null ? null : this.text(content.number, 15, 22, { role: 'strong', color: style.accent }),
            ]),
            this.salutation(),
        ];
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: ReadonlyArray<IDocumentSection>): IDocumentBlock[] {
        return sections.map((section) => this.section(section));
    }

    /**
     * The code stands in the side column, so the running text only names the transfer.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return this.paragraph(formatLabel(this.intl.payment.sentence, payment.iban, payment.beneficiaryName, payment.remittance));
    }

    /**
     * Creates one part of the content.
     *
     * @protected
     * @param part - The part.
     * @returns The blocks in reading order.
     */
    protected override part(part: DocumentPart): IDocumentBlock[] {
        return part.type === 'SECTIONS' ? [stackBlock(14, this.sectionsBlock(part.sections))] : super.part(part);
    }

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        return areas.map((area) =>
            solidBlock(
                boxBlock(stackBlock(9, [this.heading(area.heading, 17), area.body]), {
                    top: { color: this.style.line, width: 1 },
                    padding: [20, 0, 0, 0],
                }),
            ),
        );
    }

    private drawSide(canvas: DocumentCanvas): void {
        canvas.fill(boxShape(SIDE, 0, SIDE_WIDTH, 1123, corners(0)), this.style.tint);
        canvas.rect(SIDE, 0, SIDE_WIDTH, 8, this.style.strong);
    }

    private sideFacts(facts: ReadonlyArray<IDocumentFact>): IDocumentBlock {
        return stackBlock(
            13,
            facts.map((fact) => this.fact(fact, { size: 13.5 })),
        );
    }

    // #endregion
}
