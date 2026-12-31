// #region Imports

import { formatLabel } from '@flamox365/design-model';
import type { IDocumentFact, IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, solidBlock, stackBlock } from '../engine/blocks/arrangeBlocks.js';
import type { IBlockLayout, IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape } from '../engine/DocumentShape.js';
import { qrBlock } from '../engine/qrBlock.js';
import { columnsMarked, type IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';

// #endregion

const side = 574;
const sideWidth = 220;
const sideLeft = side + 22;
const sideText = sideWidth - 42;
const legalBottom = 1078;
const largestPicture = 330;
const smallestPicture = 120;
const labelWidth = 140;

/**
 * The design `split`: the content beside a column in the main color with facts, total and the details of the company. The total stands on the second color.
 *
 * @public
 */
export class SplitLayout extends DesignLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = this.spaced(20);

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

    /**
     * Whether the table of positions needs a narrow form.
     *
     * @protected
     * @readonly
     */
    protected override get isNarrow(): boolean {
        return true;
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
     * Draws the head and the column of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        this.drawSide(canvas);
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        const summary = this.summary(this.codeInSide()).layout(sideText);
        const below = this.totalSurface(18).layout(sideWidth);
        const height = Math.min(largestPicture, this.legalTop() - below.height - summary.height - 48);
        const hasPicture = this.picture !== null && height >= smallestPicture;
        if (this.picture && hasPicture) {
            canvas.cover(this.picture, boxShape(side, 0, sideWidth, height));
        }
        const total = hasPicture ? below : this.totalSurface(46).layout(sideWidth);
        const top = hasPicture ? height : 0;
        total.paint(canvas, side, top);
        summary.paint(canvas, sideLeft, top + total.height + 24);
    }

    /**
     * Draws the head and the column of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { content } = this;
        this.drawSide(canvas);
        this.drawLogo(canvas, 94, 38, 140, 34);
        const facts = [...(content.number === null ? [] : [{ label: content.title, value: content.number }]), ...content.facts];
        this.put(canvas, this.sideFacts(facts), sideLeft, 48, sideText);
    }

    /**
     * Draws the details of the company into the column.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        const { onFill } = this.style;
        const y = this.legalTop();
        canvas.rect(sideLeft, y - 12, sideText, 1, onFill);
        this.legal().paint(canvas, sideLeft, y);
        this.drawPageNumber(canvas, sideLeft, 1090, sideText, onFill, 'left');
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
        if (this.images.picture) {
            canvas.cover(this.images.picture, boxShape(430, 0, 364, 1123));
        } else {
            canvas.rect(430, 0, 364, 1123, style.fill);
            canvas.rect(430, 0, 364, 384, style.second);
        }
        this.drawLogo(canvas, 94, 50, 210, 62);
        this.drawAddress(canvas);
        const title = [this.intl.cover.lead, content.title].map((text) => this.display(text, 64, 68, { isFitted: true }));
        this.put(canvas, stackBlock(0, title), 94, 420, 306);
        canvas.rect(94, 576, 306, 1, style.strong);
        this.put(canvas, this.text(cover.project, 20, 29, { keepsWords: true }), 94, 596, 306);
        this.put(
            canvas,
            stackBlock(
                13,
                cover.facts.map((fact) => this.fact(fact)),
            ),
            94,
            880,
            306,
        );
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
            stackBlock(6, [
                this.display(content.title, 48, 54, { isFitted: true }),
                content.number === null ? null : this.text(content.number, 15, 22, { role: 'strong', color: style.secondText }),
            ]),
            this.salutation(),
        ];
    }

    /**
     * Creates no facts, because the column shows them on every page.
     *
     * @protected
     * @returns An empty list.
     */
    protected override plainFacts(): IDocumentBlock[] {
        return [];
    }

    /**
     * Keeps the height of the content, because the details of the company stand beside it.
     *
     * @protected
     * @returns Always zero.
     */
    protected override footerRise(): number {
        return 0;
    }

    /**
     * Creates the wording below the positions with labels at the left.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        const texts = sections.map(({ heading, paragraphs }) => {
            const body = paragraphs.map((text) => this.quiet(text));
            return this.labelled(heading, stackBlock(4, body));
        });
        return [stackBlock(0, texts)];
    }

    /**
     * Creates the optional areas with labels at the left.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        return [
            stackBlock(
                0,
                areas.map(({ heading, body }) => solidBlock(this.labelled(heading, body))),
            ),
        ];
    }

    /**
     * Creates the text for the transfer. The code stands in the column when it has room there.
     *
     * @protected
     * @param payment - The transfer.
     * @returns The block.
     */
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return this.codeInSide() === null
            ? super.paymentBlock(payment)
            : this.paragraph(formatLabel(this.intl.payment.sentence, payment.iban, payment.beneficiaryName, payment.remittance));
    }

    /** Finds the transfer whose code stands in the column of the first page. */
    private codeInSide(): IDocumentPayment | null {
        const part = this.content.parts.find(({ type }) => type === 'PAYMENT');
        if (part?.type !== 'PAYMENT' || !this.design.settings.showPaymentCode || !this.isLetter) return null;
        const height = this.totalSurface(46).layout(sideWidth).height + this.summary(part.payment).layout(sideText).height;
        return height + 48 <= this.legalTop() ? part.payment : null;
    }

    /** The total across the whole column. A document without one only shows the second color. */
    private totalSurface(top: number): IDocumentBlock {
        const { onFill, onSecond, second, solid } = this.style;
        const { total } = this.content;
        const amount =
            total === null
                ? []
                : [
                      this.text(total.label, 12, 17, { color: onSecond }),
                      this.text(total.value, 26, 33, { role: 'strong', color: onSecond, spacing: -0.6, isFitted: true }),
                  ];
        return boxBlock(stackBlock(0, amount), {
            fill: second,
            padding: total === null ? [12, 0, 12, 0] : [top, 20, 18, 22],
            // Without a second color a line separates the total from the column.
            ...(total !== null && second === solid ? { bottom: { color: onFill, width: 1 } } : {}),
        });
    }

    private summary(payment: IDocumentPayment | null): IDocumentBlock {
        const color = this.style.onFill;
        const { shortHeading, shortInstruction } = this.intl.payment;
        return stackBlock(22, [
            this.sideFacts(this.content.facts),
            payment === null
                ? null
                : stackBlock(8, [
                      qrBlock(payment.payload, 96, 7, 6),
                      this.text(shortHeading, 14, 19, { role: 'strong', color }),
                      this.text(shortInstruction, 11.5, 16, { color }),
                  ]),
        ]);
    }

    private sideFacts(facts: readonly IDocumentFact[]): IDocumentBlock {
        const color = this.style.onFill;
        return stackBlock(
            13,
            facts.map((fact) => this.fact(fact, { size: 13.5, color, labelColor: color })),
        );
    }

    private drawSide(canvas: DocumentCanvas): void {
        canvas.rect(side, 0, sideWidth, 1123, this.style.fill);
    }

    private legal(): IBlockLayout {
        return stackBlock(
            8,
            this.content.footer.map((column) => this.footerColumn(column, 9.8, 13.5, this.style.onFill)),
        ).layout(sideText);
    }

    private legalTop(): number {
        return legalBottom - this.legal().height;
    }

    /** Places a label beside its content. Long content continues on the next page in its own column. */
    private labelled(label: string | null, body: IDocumentBlock): IDocumentBlock {
        const { fontSize, leading, line } = this.style;
        const heading = this.display(label ?? '', fontSize + 1, leading, { keepsWords: true, minimumFit: 0.7 });
        return boxBlock(label === null ? body : columnsMarked(boxBlock(heading, { padding: [0, 14, 0, 0] }), body, labelWidth), {
            top: { color: line, width: 1 },
            padding: [this.spaced(13), 0, this.spaced(13), 0],
        });
    }

    // #endregion
}
