// #region Imports

import { formatLabel } from '@flamox365/design-model';
import { type IDocumentSection, isSalesDocument } from '@flamox365/document-model';
import { boxBlock, columnsBlock, gridBlock, stackBlock } from '../../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../../engine/DocumentFlow.js';
import { boxShape, corners } from '../../engine/DocumentShape.js';
import { DocumentLayout, fitInto, FOOTER_BOTTOM, type IDocumentArea } from '../../layouts/DocumentLayout.js';
import type { IIssuedLayoutTraits } from './createIssuedStyle.js';

// #endregion

/**
 * The typeface, the neutral colors and the measures of this layout.
 *
 * @public
 */
export const MAGAZINE_TRAITS: IIssuedLayoutTraits = {
    typeface: 'NEWSREADER',
    ink: '#1B1B1B',
    mute: '#55524E',
    line: '#CFCBC5',
    fontSize: 14,
    leading: 20,
    radii: { SQUARE: 0, SOFT: 8, ROUND: 14 },
};

const DROP_CAP_SIZE = 60;
const DROP_CAP_HEIGHT = 46;

/**
 * Centered head, serif title and a drop cap like in a magazine.
 *
 * @public
 */
export class MagazineLayout extends DocumentLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = 16;

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected readonly tableMode = 'SERIF';

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsMode = 'SERIF';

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
        return { x: 94, top: pageIndex === 0 && this.isLetter ? 358 : 144, bottom: 1010, width: 624 };
    }

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFirst(canvas: DocumentCanvas): void {
        this.drawMasthead(canvas);
        this.drawAddress(canvas);
        if (this.picture) {
            canvas.cover(this.picture, boxShape(510, 134, 208, 200, corners(this.style.radius)), [0.5, 0.3]);
        }
    }

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFollowing(canvas: DocumentCanvas): void {
        this.drawMasthead(canvas);
    }

    /**
     * Tells how far a long footer moves up.
     *
     * @protected
     * @returns The distance in pixels.
     */
    protected override footerRise(): number {
        return Math.max(0, 1039 + this.legalLine().layout(624).height - FOOTER_BOTTOM);
    }

    /**
     * Draws the footer.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        const rise = this.footerRise();
        canvas.rect(94, 1030 - rise, 624, 1, this.style.ink);
        this.put(canvas, this.legalLine(), 94, 1039 - rise, 624);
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
        this.put(canvas, this.text(content.title, 150, 131, { role: 'display', spacing: -8, isFitted: true }), 94, 32, 624);
        this.drawAddress(canvas);
        this.drawLogo(canvas, 490, 186, 190, 60);
        this.put(
            canvas,
            this.text(cover.facts.map(({ label, value }) => `${label} ${value}`).join('\n'), 15, 23, {
                role: 'italic',
            }),
            490,
            262,
            228,
        );
        const shape = boxShape(94, 384, 624, 500, corners(style.radius));
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape, [0.5, 0.4]);
        } else {
            canvas.fill(shape, style.fill);
        }
        this.put(canvas, this.text(cover.project, 34, 39, { keepsWords: true, role: 'display', spacing: -1, isBalanced: true }), 94, 908, 364);
        canvas.rect(490, 912, 228, 1, style.ink);
        this.put(
            canvas,
            this.text(content.contact === null ? content.author : formatLabel(this.intl.issued.author, content.contact.name), 15, 22, {
                role: 'italic',
                color: style.accent,
            }),
            490,
            924,
            228,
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
        const facts = content.facts.filter((fact) => fact.value !== content.date);
        return [
            this.text(content.title, 60, 60, { role: 'display', spacing: -2, isFitted: true }),
            columnsBlock(
                0,
                facts.map((fact, index) => ({
                    block: {
                        layout: (width: number) => {
                            const inset = index === 0 ? 0 : 16;
                            const text = stackBlock(0, [
                                this.text(fact.label, 12.5, 17, { role: 'italic', color: style.mute }),
                                this.text(fact.value, 15, 21, { role: 'strong' }),
                            ]).layout(width - inset - 8);
                            return {
                                height: text.height,
                                paint: (canvas: DocumentCanvas, x: number, y: number) => {
                                    if (index > 0) {
                                        canvas.rect(x, y, 1, text.height, style.line);
                                    }
                                    text.paint(canvas, x + inset, y);
                                },
                            };
                        },
                    },
                })),
            ),
            this.dropCap([content.salutation, ...content.introduction].filter(Boolean).join(' ')),
        ];
    }

    /**
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected override plainTitle(): IDocumentBlock {
        return this.text(this.content.title, 48, 52, {
            role: 'display',
            spacing: -1.6,
            isBalanced: true,
            keepsWithNext: true,
        });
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
            ...(isSalesDocument(this.content.kind)
                ? [this.text(this.intl.issued.agreement, 32, 38, { role: 'display', spacing: -0.8, keepsWithNext: true })]
                : []),
            gridBlock(
                2,
                32,
                16,
                sections.map((section) => this.section(section)),
                { maximumRowHeight: 200, spreadsSingle: true },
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
        const { style, design } = this;
        const reputation = areas.find((area) => area.key === 'REPUTATION');
        const others = areas.filter((area) => area.key !== 'REPUTATION');
        const quote = design.settings.showQuote ? design.areas.quote : null;
        const isLong = (quote?.length ?? 0) > 130;
        return [
            ...(reputation
                ? [
                      boxBlock(
                          stackBlock(14, [
                              quote === null
                                  ? this.heading(reputation.heading)
                                  : this.text(formatLabel(this.intl.reputation.quote, quote), isLong ? 22 : 34, isLong ? 29 : 41, {
                                        role: 'italic',
                                        spacing: -0.5,
                                        align: 'center',
                                        isBalanced: true,
                                    }),
                              this.ratingLine(16, 'center'),
                          ]),
                          {
                              top: { color: style.ink, width: 1 },
                              bottom: { color: style.ink, width: 1 },
                              padding: [26, 20, 26, 20],
                          },
                      ),
                  ]
                : []),
            ...(others.length === 0 ? [] : super.areasBlock(others)),
        ];
    }

    private drawMasthead(canvas: DocumentCanvas): void {
        const { style, content } = this;
        const logo = this.design.settings.showLogo ? this.images.logo : null;
        if (logo) {
            const size = fitInto(logo, 220, 46);
            canvas.image(logo, (794 - size.width) / 2, 30 + (46 - size.height) / 2, size.width, size.height);
        } else {
            this.put(canvas, this.text(content.author, 24, 30, { role: 'strong', align: 'center', isFitted: true }), 94, 38, 624);
        }
        canvas.rect(94, 84, 624, 1, style.ink);
        canvas.rect(94, 115, 624, 1, style.ink);
        const look = { role: 'italic' } as const;
        const number = content.number === null ? content.title : formatLabel(this.intl.page.documentNumber, content.number);
        this.put(canvas, this.text(number, 13, 18, look), 94, 91, 260);
        this.put(canvas, this.text(content.date, 13, 18, { ...look, align: 'center' }), 94, 91, 624);
        this.put(canvas, this.text(this.pageLabel(canvas), 13, 18, { ...look, align: 'right' }), 458, 91, 260);
    }

    /** Introduction whose first letter is two lines high. */
    private dropCap(text: string): IDocumentBlock {
        const first = [...text][0];
        if (first === undefined || !/\p{L}/u.test(first)) {
            return this.paragraph(text);
        }
        const size = this.style.fontSize + 2;
        const leading = 23;
        const cap = this.look(DROP_CAP_SIZE, DROP_CAP_HEIGHT, { role: 'strong', color: this.style.accent });
        const indent = Math.ceil(this.type.width(first.toUpperCase(), cap)) + 9;
        const style = this.look(size, leading);
        return {
            layout: (width) => {
                const rest = text.slice(first.length);
                const beside = this.type.lines([{ text: rest }], style, width - indent).slice(0, 2);
                const words = beside.map((line) => line.pieces.map((piece) => piece.text).join(''));
                const taken = words.join(' ').split(/\s+/u).filter(Boolean).length;
                const below = rest.trimStart().split(/\s+/u).slice(taken).join(' ');
                const head = this.text(words.join('\n'), size, leading).layout(width - indent);
                const tail = below === '' ? null : this.text(below, size, leading).layout(width);
                return {
                    height: Math.max(head.height, DROP_CAP_HEIGHT) + (tail?.height ?? 0),
                    paint: (canvas, x, y) => {
                        canvas.text(first.toUpperCase(), {
                            x: x - 2,
                            baseline: y + leading + this.type.baseline(style),
                            role: 'strong',
                            size: DROP_CAP_SIZE,
                            color: this.style.accent,
                        });
                        head.paint(canvas, x + indent, y);
                        tail?.paint(canvas, x, y + DROP_CAP_HEIGHT);
                    },
                };
            },
        };
    }

    private legalLine(): IDocumentBlock {
        return this.text(this.content.footer.map((column) => [column.heading, ...column.paragraphs].filter(Boolean).join(', ')).join('  ·  '), 10.5, 15, {
            role: 'italic',
            color: this.style.mute,
            align: 'center',
        });
    }

    // #endregion
}
