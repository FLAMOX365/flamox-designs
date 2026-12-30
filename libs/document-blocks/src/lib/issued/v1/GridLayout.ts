// #region Imports

import type { IDocumentPayment, IDocumentSection, IDocumentSignature } from '@flamox365/document-model';
import { boxBlock, columnsBlock, solidBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea, type IFooterPlace } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const GRID_TRAITS: IIssuedLayoutTraits = {
    typeface: 'INTER',
    ink: '#15181C',
    mute: '#50565E',
    line: '#CDD1D6',
    fontSize: 13,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 8, ROUND: 14 },
};

const COLUMNS = [94, 257, 420, 583] as const;
const COLUMN_WIDTH = 149;

/**
 * Four strict columns with labels in the first one.
 *
 * @public
 */
export class GridLayout extends DocumentLayout {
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
    protected readonly totalsMode = 'RULE';

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * Whether the head introduces the contact.
     *
     * @protected
     * @readonly
     */
    protected override get showsContactInHead(): boolean {
        return this.content.contact !== null && this.picture === null;
    }

    /**
     * The place of the footer.
     *
     * @protected
     * @readonly
     */
    protected override get footer(): IFooterPlace {
        return { x: 94, width: 624, y: 1026, hasRule: false, numberY: 993 };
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 408 : 98, bottom: 988, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { style, content } = this;
        canvas.rect(0, 0, 794, 10, style.fill);
        this.drawLogo(canvas, 94, 40, 200, 64);
        const width = 298;
        this.put(
            canvas,
            stackBlock(0, [
                this.text(content.title, 40, 46, { role: 'display', spacing: -1, isFitted: true }),
                content.number === null ? null : this.text(content.number, 15, 22, { color: style.mute }),
            ]),
            COLUMNS[2],
            42,
            width,
        );
        canvas.rect(94, 136, 624, 2, style.ink);
        this.drawAddress(canvas);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(COLUMNS[2], 150, width, 164));
        } else if (content.contact) {
            const { name, phone, email } = content.contact;
            this.put(
                canvas,
                stackBlock(10, [
                    this.text(this.labels.issued.contact, 11.5, 15, { color: style.accent }),
                    this.design.settings.showContact ? this.contactBody(68) : this.text([name, phone, email].filter(Boolean).join('\n'), 13.5, 20),
                ]),
                COLUMNS[2],
                191,
                width,
            );
        }
        canvas.rect(94, 336, 624, 1, style.line);
        content.facts.slice(0, 4).forEach((fact, index) => {
            this.put(canvas, this.fact(fact, { size: 14, labelColor: style.accent }), COLUMNS[index]!, 346, COLUMN_WIDTH - 8);
        });
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        const { style, content } = this;
        canvas.rect(0, 0, 794, 10, style.fill);
        this.drawLogo(canvas, 94, 34, 140, 32);
        this.put(
            canvas,
            this.text(
                [{ text: content.title, role: 'strong' }, ...(content.number === null ? [] : [{ text: `  ${content.number}`, color: style.mute }])],
                14,
                20,
                { align: 'right' },
            ),
            COLUMNS[2],
            40,
            298,
        );
        canvas.rect(94, 76, 624, 2, style.ink);
    }

    /**
     * Draws the footer.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        canvas.rect(94, 1014 - this.footerRise(), 624, 1, this.style.ink);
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
        for (const x of [80, COLUMNS[1] - 14, COLUMNS[2] - 14, COLUMNS[3] - 14, 732]) {
            canvas.rect(x, 0, 1, 1123, style.line);
        }
        canvas.rect(0, 0, 794, 10, style.fill);
        canvas.rect(90, 46, 300, 70, '#FFFFFF');
        this.drawLogo(canvas, 94, 50, 200, 62);
        canvas.rect(90, 166, 300, 180, '#FFFFFF');
        this.drawAddress(canvas);
        canvas.rect(COLUMNS[3] - 13, 154, 162, 200, style.fill);
        this.put(
            canvas,
            stackBlock(
                10,
                cover.facts.map((fact) => this.fact(fact, { size: 14, color: style.onFill, labelColor: style.onFill })),
            ),
            COLUMNS[3],
            170,
            138,
        );
        canvas.rect(81, 410, 651, 170, '#FFFFFF');
        this.put(canvas, this.text(content.title, 132, 132, { role: 'display', spacing: -6, isFitted: true }), 94, 422, 624);
        if (this.images.picture) {
            canvas.cover(this.images.picture, boxShape(COLUMNS[1] - 13, 610, 488, 400));
        } else {
            canvas.rect(COLUMNS[1] - 13, 610, 488, 400, style.tint);
        }
        canvas.rect(81, 610, 162, 400, style.fill);
        this.put(canvas, this.text(cover.project, 18, 24, { role: 'strong', color: style.onFill, keepsWords: true }), 94, 626, 138);
        const contact = content.contact;
        if (contact) {
            canvas.rect(81, 1026, 651, 50, '#FFFFFF');
            this.put(
                canvas,
                stackBlock(0, [
                    this.text(contact.name, 13, 18, { role: 'strong' }),
                    contact.role === null ? null : this.text(contact.role, 11.5, 16, { color: style.mute }),
                ]),
                94,
                1034,
                140,
            );
            this.put(canvas, this.text(contact.phone ?? '', 13, 18), COLUMNS[1], 1034, 140);
            this.put(canvas, this.text(contact.email ?? '', 13, 18, { isFitted: true }), COLUMNS[2], 1034, 298);
        }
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
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: ReadonlyArray<IDocumentSection>): IDocumentBlock[] {
        return [
            stackBlock(
                0,
                sections.map((section) =>
                    this.labelled(
                        section.heading ?? '',
                        stackBlock(
                            4,
                            section.paragraphs.map((text) => this.text(text, this.style.fontSize, this.style.leading)),
                        ),
                        13,
                    ),
                ),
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
            stackBlock(
                0,
                areas.map((area) => solidBlock(this.labelled(area.heading, area.body, 22))),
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
    protected override paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return this.labelled(this.labels.issued.payment, this.compactPayment(payment, 92), 13);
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
        return this.labelled(
            heading,
            stackBlock(3, [text === null ? null : this.text(text, this.style.fontSize, this.style.leading), this.signatureBlock(signature)]),
            13,
        );
    }

    /** Label in the first column, content in the other three. */
    private labelled(label: string, body: IDocumentBlock, padding: number): IDocumentBlock {
        const heading = this.text(label, 13, 20, { role: 'strong', color: this.style.accent });
        const row = columnsBlock(14, [{ width: COLUMN_WIDTH, block: heading }, { block: body }]);
        return boxBlock(
            {
                layout: (width) => {
                    const content = body.layout(width - COLUMN_WIDTH - 14);
                    const whole = row.layout(width);
                    return {
                        ...whole,
                        // Long wording continues on the next page inside its own columns.
                        split: (available) => {
                            const parts = content.split?.(available) ?? null;
                            return (
                                parts && [
                                    {
                                        height: Math.max(20, parts[0].height),
                                        paint: (canvas, x, y) => {
                                            heading.layout(COLUMN_WIDTH).paint(canvas, x, y);
                                            parts[0].paint(canvas, x + COLUMN_WIDTH + 14, y);
                                        },
                                    },
                                    {
                                        ...parts[1],
                                        paint: (canvas, x, y) => parts[1].paint(canvas, x + COLUMN_WIDTH + 14, y),
                                        split: undefined as never,
                                    },
                                ]
                            );
                        },
                    };
                },
            },
            { top: { color: this.style.line, width: 1 }, padding: [padding, 0, padding, 0] },
        );
    }

    // #endregion
}
