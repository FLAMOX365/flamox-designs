// #region Imports

import { formatLabel } from '@flamox365/design-model';
import type { IDocumentFact, IDocumentSection } from '@flamox365/document-model';
import { boxBlock, columnsBlock, stackBlock } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import { boxShape } from '../engine/DocumentShape.js';
import { fitInto, FOOTER_BOTTOM, type IDocumentArea } from '../layouts/DocumentLayout.js';
import { DesignLayout } from './DesignLayout.js';

// #endregion

const footTop = 1039;

/** The picture of the cover from edge to edge. */
const coverPictureTop = 372;
const coverPictureHeight = 440;

/**
 * The design `magazine`: a very large headline, thin lines and a tall picture beside the title.
 *
 * @public
 */
export class MagazineLayout extends DesignLayout {
    // #region Fields

    /**
     * The distance between the parts of the content.
     *
     * @public
     * @readonly
     */
    public readonly gap = this.spaced(16);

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
            canvas.cover(this.picture, boxShape(510, 134, 208, 312), [0.5, 0.35]);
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
     * Draws the details of the company as one centered text.
     *
     * @public
     * @param canvas - The page.
     */
    public override drawFoot(canvas: DocumentCanvas): void {
        const rise = this.footerRise();
        canvas.rect(94, footTop - 9 - rise, 624, 1, this.style.emphasis);
        this.put(canvas, this.legalText(), 94, footTop - rise, 624);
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
        const facts = cover.facts.map(({ label, value }) => `${label} ${value}`).join('\n');
        this.drawLogo(canvas, 94, 54, 220, 60);
        this.drawAddress(canvas);
        this.put(canvas, this.text(facts, 14.5, 23, { role: 'italic' }), 490, 192, 228);
        const shape = boxShape(0, coverPictureTop, 794, coverPictureHeight);
        if (this.images.picture) {
            canvas.cover(this.images.picture, shape, [0.5, 0.4]);
        } else {
            canvas.fill(shape, style.fill);
        }
        // As on the website the large title lies across the lower edge of the picture on the color of the page.
        const title = this.display(content.title, 150, 150, { isFitted: true }).layout(624);
        const top = coverPictureTop + coverPictureHeight - title.height * 0.5;
        const width = Math.min(700, this.type.width(content.title, { role: 'display', size: 150, spacing: style.headingTracking(150) * 150 }) + 40);
        canvas.rect(0, top, 94 + width, title.height, '#ffffff');
        title.paint(canvas, 94, top);
        this.put(canvas, this.display(cover.project, 34, 40, { keepsWords: true, isBalanced: true }), 94, top + title.height + 22, 624);
    }

    /**
     * Creates the headline, the facts and the beginning of the letter.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected opening(): IDocumentBlock[] {
        const { date, facts, introduction, salutation } = this.content;
        const [first, ...paragraphs] = [salutation, ...introduction].filter((text): text is string => text !== null && text.trim() !== '');
        return [
            this.headline(),
            // The masthead already shows the date.
            this.dividedFacts(facts.filter(({ value }) => value !== date)),
            stackBlock(6, [first === undefined ? null : this.text(first, 17, 25, { role: 'strong' }), ...paragraphs.map((text) => this.text(text, 15.5, 23))]),
        ];
    }

    /**
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected override plainTitle(): IDocumentBlock {
        return this.display(this.content.title, 48, 52, { isBalanced: true, keepsWithNext: true });
    }

    /**
     * Tells how far a long text of the footer moves up.
     *
     * @protected
     * @returns The distance in pixels.
     */
    protected override footerRise(): number {
        return Math.max(0, footTop + this.legalText().layout(624).height - FOOTER_BOTTOM);
    }

    /**
     * Creates the wording below the positions.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @returns The blocks in reading order.
     */
    protected override sectionsBlock(sections: readonly IDocumentSection[]): IDocumentBlock[] {
        return this.sectionGrid(sections, 32, 18, { top: { color: this.style.line, width: 1 }, padding: [10, 0, 0, 0] });
    }

    /**
     * Creates the optional areas. The words of customers stand between two lines.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        const rule = { color: this.style.emphasis, width: 1 };
        const reputation = areas.find(({ key }) => key === 'REPUTATION');
        const others = areas.filter((area) => area !== reputation);
        return [
            ...(reputation ? [boxBlock(this.quoteBody(reputation, 32, 22, 'center'), { top: rule, bottom: rule, padding: [26, 20, 26, 20] })] : []),
            ...(others.length === 0 ? [] : super.areasBlock(others)),
        ];
    }

    /** The headline. Beside the picture it only uses the free width. */
    private headline(): IDocumentBlock {
        const title = this.display(this.content.title, 92, 92, { isFitted: true });
        const hasPicture = this.picture !== null;
        return { layout: (width) => title.layout(hasPicture ? width - 232 : width) };
    }

    private dividedFacts(facts: readonly IDocumentFact[]): IDocumentBlock {
        return columnsBlock(
            0,
            facts.map((fact, index) => ({ block: this.dividedFact(fact, index === 0) })),
        );
    }

    private dividedFact({ label, value }: IDocumentFact, isFirst: boolean): IDocumentBlock {
        const { line, mute } = this.style;
        const text = stackBlock(0, [
            this.text(label, 12, 17, { role: 'italic', color: mute }),
            this.text(value, 14.5, 21, { role: 'strong', isFitted: true, minimumFit: 0.8 }),
        ]);
        const inset = isFirst ? 0 : 16;
        return {
            layout: (width) => {
                const { height, paint } = text.layout(width - inset - 8);
                return {
                    height,
                    paint: (canvas, x, y) => {
                        if (!isFirst) {
                            canvas.rect(x, y, 1, height, line);
                        }
                        paint(canvas, x + inset, y);
                    },
                };
            },
        };
    }

    private drawMasthead(canvas: DocumentCanvas): void {
        const { content, style } = this;
        const logo = this.design.settings.showLogo ? this.images.logo : null;
        if (logo) {
            const { width, height } = fitInto(logo, 220, 46);
            canvas.image(logo, (794 - width) / 2, 30 + (46 - height) / 2, width, height);
        } else {
            this.put(canvas, this.text(content.author, 24, 30, { role: 'strong', align: 'center', isFitted: true }), 94, 38, 624);
        }
        canvas.rect(94, 84, 624, 1, style.emphasis);
        canvas.rect(94, 115, 624, 1, style.emphasis);
        const look = { role: 'italic', isFitted: true } as const;
        const number = content.number === null ? content.title : formatLabel(this.intl.page.documentNumber, content.number);
        this.put(canvas, this.text(number, 12.5, 18, { ...look, color: style.secondText }), 94, 91, 230);
        this.put(canvas, this.text(content.date, 12.5, 18, { ...look, align: 'center' }), 334, 91, 144);
        this.put(canvas, this.text(this.pageLabel(canvas), 12.5, 18, { ...look, align: 'right' }), 488, 91, 230);
    }

    private legalText(): IDocumentBlock {
        const columns = this.content.footer.map(({ heading, paragraphs }) => [heading, ...paragraphs].filter(Boolean).join(', '));
        return this.text(columns.join('  ·  '), 10, 14.5, { color: this.style.mute, align: 'center' });
    }

    // #endregion
}
