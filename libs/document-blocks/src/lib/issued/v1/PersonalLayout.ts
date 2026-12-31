// #region Imports

import { formatLabel } from '@flamox365/design-model';
import type { DocumentPart, IDocumentFact, IDocumentPayment, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, columnsBlock, drawingBlock, gridBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, circleShape, corners } from '../../engine/DocumentShape.js';
import { DocumentLayout, type IDocumentArea } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const PERSONAL_TRAITS: IIssuedLayoutTraits = {
    typeface: 'SOURCE_SERIF',
    ink: '#211D1B',
    mute: '#5B5350',
    line: '#DED8D3',
    fontSize: 13.5,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 16, ROUND: 26 },
};

/**
 * A letter that opens with the salutation and the person behind it.
 *
 * @public
 */
export class PersonalLayout extends DocumentLayout {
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
    protected readonly tableMode = 'AIR';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'THIN';

    /**
     * The width of the total in pixels.
     *
     * @protected
     * @readonly
     */
    protected override readonly totalsWidth = 302;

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
        return this.content.contact !== null;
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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 364 : 104, bottom: 996, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        const { style, content } = this;
        if (this.picture) {
            canvas.cover(this.picture, boxShape(422, 0, 372, 160));
        } else {
            canvas.rect(654, 66, 64, 4, style.strong);
        }
        this.drawLogo(canvas, 94, 50, 200, 60);
        this.drawAddress(canvas);
        if (content.contact) {
            this.put(canvas, this.personCard(84, 17, 12), 422, 186, 296);
        }
        this.put(
            canvas,
            gridBlock(
                2,
                16,
                6,
                this.headFacts.slice(0, 2).map((fact) => this.fact(fact, { size: 13 })),
            ),
            422,
            content.contact ? 290 : 190,
            296,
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
        this.put(canvas, this.text(this.reference, 13, 18, { color: this.style.mute, align: 'right' }), 300, 48, 418);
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
        this.drawLogo(canvas, 94, 50, 200, 60);
        canvas.rect(654, 66, 64, 4, style.strong);
        this.drawAddress(canvas);
        const y = 410;
        const greeting = this.text((content.salutation ?? this.intl.issued.greeting).replace(/,$/u, ','), 60, 68, {
            role: 'display',
            spacing: -1.8,
        });
        const height = this.put(canvas, greeting, 94, y, 624);
        this.put(canvas, this.text(formatLabel(this.intl.issued.introduction, content.title, cover.project), 21, 33), 94, y + height + 24, 540);
        if (this.images.picture) {
            canvas.cover(this.images.picture, boxShape(94, 740, 624, 250, corners(style.radius)));
        } else if (content.contact) {
            this.put(canvas, this.personCard(190, 28, 16), 94, 770, 624);
        }
        canvas.rect(94, 1030, 624, 1, style.strong);
        this.put(
            canvas,
            this.text(cover.facts.map(({ label, value }) => `${label} ${value}`).join(',  '), 14, 20, {
                color: style.mute,
            }),
            94,
            1043,
            624,
        );
    }

    /** Facts that neither the reference line nor the contact card already shows. */
    private get headFacts(): ReadonlyArray<IDocumentFact> {
        const { content } = this;
        return content.facts.filter((fact) => fact.value !== content.date && !this.isContactFact(fact.value));
    }

    /**
     * Creates the title and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const { content, style } = this;
        const others = this.headFacts.slice(2);
        return [
            stackBlock(2, [
                this.text(`${this.reference}, ${content.date}`, 14, 20, { role: 'strong', color: style.accent }),
                // A document without salutation, such as a report, opens with its title.
                this.text(content.salutation ?? content.title, 34, 42, {
                    role: 'display',
                    spacing: -0.8,
                    isFitted: true,
                }),
            ]),
            ...(others.length === 0 ? [] : [this.factLine(others)]),
            stackBlock(
                6,
                content.introduction.map((text) => this.text(text, 16, 25)),
            ),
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
        return [
            gridBlock(
                2,
                32,
                18,
                sections.map((section) => this.section(section)),
                { maximumRowHeight: 200, spreadsSingle: true },
            ),
        ];
    }

    /**
     * Creates the total together with the payment code.
     *
     * @protected
     * @param totals - The amounts.
     * @param payment - The transfer.
     * @returns The blocks in reading order.
     */
    protected override totalsAndPayment(totals: Extract<DocumentPart, { type: 'TOTALS' }>, payment: IDocumentPayment): IDocumentBlock[] {
        return this.design.settings.showPaymentCode
            ? [columnsBlock(32, [{ block: this.compactPayment(payment, 84) }, { width: 302, block: this.totalsColumn(totals.rows, totals.total) }])]
            : super.totalsAndPayment(totals, payment);
    }

    /**
     * Creates the end of a letter.
     *
     * @protected
     * @param part - The part.
     * @returns The block.
     */
    protected override closingBlock(part: Extract<DocumentPart, { type: 'CLOSING' }>): IDocumentBlock {
        const portrait = this.images.portrait;
        if (!portrait || this.content.contact === null || part.name !== this.content.contact.name) {
            return super.closingBlock(part);
        }
        const text = [part.greeting, part.name, ...part.lines].filter((line) => line !== '');
        return stackBlock(14, [
            ...part.paragraphs.map((paragraph) => this.text(paragraph, 16, 25)),
            columnsBlock(
                16,
                [
                    { width: 64, block: this.portrait(64, 2) },
                    {
                        block: this.text(
                            text.map((line, index) => ({
                                text: `${index === 0 ? '' : '\n'}${line}`,
                                role: line === part.name ? ('strong' as const) : ('regular' as const),
                            })),
                            14.5,
                            21,
                        ),
                    },
                ],
                'center',
            ),
            part.notice === null ? null : this.text(part.notice, 10.5, 15, { color: this.style.mute }),
        ]);
    }

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        const { style, design } = this;
        const reputation = areas.find((area) => area.key === 'REPUTATION');
        const others = areas.filter((area) => area.key !== 'REPUTATION');
        const quote = design.settings.showQuote ? design.areas.quote : null;
        const isLong = (quote?.length ?? 0) > 150;
        return [
            ...(reputation
                ? [
                      boxBlock(
                          stackBlock(12, [
                              quote === null
                                  ? this.heading(reputation.heading)
                                  : this.text(formatLabel(this.intl.reputation.quote, quote), isLong ? 18 : 24, isLong ? 26 : 33, {
                                        role: 'strong',
                                        isBalanced: true,
                                    }),
                              this.ratingLine(16),
                          ]),
                          { fill: style.tint, padding: [26, 32, 26, 32], radius: style.radius },
                      ),
                  ]
                : []),
            ...(others.length === 0
                ? []
                : [
                      gridBlock(
                          2,
                          32,
                          32,
                          others.map((area) =>
                              boxBlock(stackBlock(9, [this.heading(area.heading, 17), area.body]), {
                                  top: { color: style.strong, width: 1 },
                                  padding: [14, 0, 0, 0],
                              }),
                          ),
                      ),
                  ]),
        ];
    }

    private isContactFact(value: string): boolean {
        const contact = this.content.contact;
        return contact !== null && [contact.name, contact.phone, contact.email].includes(value);
    }

    private personCard(size: number, nameSize: number, textSize: number): IDocumentBlock {
        const contact = this.content.contact!;
        const text = stackBlock(2, [
            this.text(contact.name, nameSize, nameSize + 6, { role: 'strong' }),
            stackBlock(
                0,
                [contact.role, contact.phone, contact.email].map((line) =>
                    line === null
                        ? null
                        : this.text(line, textSize, textSize * 1.5, {
                              color: this.style.mute,
                              isFitted: true,
                              minimumFit: 0.75,
                          }),
                ),
            ),
        ]);
        return this.images.portrait === null
            ? text
            : columnsBlock(size > 100 ? 28 : 14, [{ width: size, block: this.portrait(size, size > 100 ? 5 : 3) }, { block: text }], 'center');
    }

    private portrait(size: number, ring: number): IDocumentBlock {
        const { style } = this;
        const image = this.images.portrait!;
        const shape = (x: number, y: number, inset: number) =>
            style.radius > 8 ? circleShape(x + inset, y + inset, size - inset * 2) : boxShape(x + inset, y + inset, size - inset * 2, size - inset * 2);
        return drawingBlock(size, (canvas, x, y) => {
            canvas.fill(shape(x, y, 0), style.strong);
            canvas.cover(image, shape(x, y, ring), [0.5, 0.2]);
        });
    }

    // #endregion
}
