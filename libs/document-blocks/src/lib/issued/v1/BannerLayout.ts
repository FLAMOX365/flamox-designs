// #region Imports

import type { IDocumentPayment } from '@flamox365/document-model';
import { boxBlock, columnsBlock, gridBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, corners, polygonShape } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea, type IFooterPlace } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const BANNER_TRAITS: IIssuedLayoutTraits = {
    typeface: 'ARCHIVO',
    ink: '#1D1918',
    mute: '#5E5753',
    line: '#DCD8D5',
    fontSize: 13,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 8, ROUND: 14 },
};

/**
 * A strong head in the brand color that carries title and facts.
 *
 * @public
 */
export class BannerLayout extends DocumentLayout {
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
    protected readonly tableMode = 'FILL';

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

    /**
     * The place of the footer.
     *
     * @protected
     * @readonly
     */
    protected override get footer(): IFooterPlace {
        return { x: 94, width: 624, y: 1032, hasRule: false, numberY: 998 };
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 378 : 92, bottom: 992, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { style, content } = this;
        const head = polygonShape([
            [0, 0],
            [794, 0],
            [794, 350],
            [474, 350],
            [474, 160],
            [0, 160],
        ]);
        canvas.fill(head, style.fill);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(594, 0, 200, 160));
        }
        this.drawLogoOnFill(canvas, 94, 22, 150, 26, [7, 12]);
        const width = this.picture ? 480 : 660;
        this.put(
            canvas,
            this.text(content.title, 72, 76, {
                role: 'display',
                spacing: -3,
                color: style.onFill,
                isFitted: true,
            }),
            94,
            70,
            width,
        );
        this.drawAddress(canvas);
        const facts = [...(content.number === null ? [] : [{ label: this.labels.issued.number, value: content.number }]), ...content.facts];
        this.put(
            canvas,
            stackBlock(
                5,
                facts.map((fact) =>
                    columnsBlock(8, [
                        {
                            width: 116,
                            block: this.text(fact.label, 13, 20, { color: style.onFill, isFitted: true }),
                        },
                        {
                            block: this.text(fact.value, 13, 20, {
                                role: 'strong',
                                color: style.onFill,
                                isFitted: true,
                                minimumFit: 0.85,
                            }),
                        },
                    ]),
                ),
            ),
            492,
            186,
            250,
        );
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { style, content } = this;
        canvas.rect(0, 0, 794, 58, style.fill);
        const look = { role: 'strong', color: style.onFill } as const;
        this.put(canvas, this.text(this.reference, 13, 18, look), 94, 20, 440);
        this.put(canvas, this.text(content.date, 13, 18, { ...look, align: 'right' }), 534, 20, 184);
    }

    /**
     * Draws the footer.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        canvas.rect(94, 1020 - this.footerRise(), 624, 3, this.style.strong);
        super.drawFoot(canvas);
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
        canvas.rect(0, 0, 794, 1123, style.fill);
        if (this.images.picture) {
            canvas.cover(this.images.picture, boxShape(440, 0, 354, 440));
        }
        this.drawLogoOnFill(canvas, 76, 40, 200, 60, [12, 16]);
        canvas.fill(boxShape(76, 166, 330, 168, corners(style.radius)), '#FFFFFF');
        this.drawAddress(canvas);
        const title = { role: 'display', spacing: -6, color: style.onFill, isFitted: true } as const;
        this.put(canvas, this.text(this.labels.coverLead, 129, 118, title), 76, 500, 680);
        this.put(canvas, this.text(content.title, 129, 118, title), 76, 618, 680);
        this.put(canvas, this.text(cover.project, 25, 35, { color: style.onFill }), 76, 800, 560);
        this.put(
            canvas,
            gridBlock(
                3,
                24,
                0,
                cover.facts.map((fact) =>
                    boxBlock(this.fact(fact, { label: 13, size: 17, color: style.onFill, labelColor: style.onFill }), {
                        top: { color: style.onFill, width: 3 },
                        padding: [12, 0, 0, 0],
                    }),
                ),
            ),
            76,
            960,
            642,
        );
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        return [this.salutation()];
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
            fill: this.style.tint,
            padding: [14, 16, 14, 16],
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
        const steps = areas.find((area) => area.key === 'STEPS');
        const others = areas.filter((area) => area.key !== 'STEPS');
        return [
            ...(steps
                ? [
                      boxBlock(
                          stackBlock(10, [
                              this.heading(steps.heading, 17, style.onFill),
                              this.stepsBody({
                                  text: style.onFill,
                                  fill: style.onFill,
                                  number: style.isPrintFriendly ? style.tint : style.strong,
                              }),
                          ]),
                          { fill: style.fill, padding: [24, 28, 24, 28], radius: style.radius },
                      ),
                  ]
                : []),
            ...(others.length === 0 ? [] : super.areasBlock(others)),
        ];
    }

    // #endregion
}
