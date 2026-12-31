// #region Imports

import { formatLabel } from '@flamox365/design-model';
import type { IDocumentSection } from '@flamox365/document-model';
import { gridBlock, solidBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import { boxShape, corners } from '../engine/DocumentShape.js';
import { DocumentLayout, fitInto, type IDocumentArea, type ITextLook } from '../layouts/DocumentLayout.js';

// #endregion

/**
 * What the designs of the directory have in common: headings in their own font and the chosen white space. Address, marks, margins and footer never depend on it.
 *
 * @public
 */
export abstract class DesignLayout extends DocumentLayout {
    // #region Fields
    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Adapts a distance between parts of the content to the chosen white space.
     *
     * @protected
     * @param distance - The distance of the design in pixels.
     * @returns The distance to use.
     */
    protected spaced(distance: number): number {
        return distance * this.style.spacing;
    }

    /**
     * Creates a text in the font of the headings.
     *
     * @protected
     * @param text - The text.
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param look - Further properties.
     * @returns The block.
     */
    protected display(text: string, size: number, leading: number, look: ITextLook = {}): IDocumentBlock {
        return this.text(text, size, leading, { role: 'display', spacing: this.style.headingTracking(size) * size, ...look });
    }

    /**
     * Creates the title with the number of the document in the second color behind it.
     *
     * @protected
     * @param size - The size of the title in pixels.
     * @param leading - The height of its line in pixels.
     * @param numberSize - The size of the number in pixels.
     * @returns The block.
     */
    protected numberedTitle(size: number, leading: number, numberSize: number): IDocumentBlock {
        return this.titleLine(size, leading, this.style.headingTracking(size) * size, numberSize, this.style.secondText);
    }

    /**
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected override plainTitle(): IDocumentBlock {
        return this.display(this.content.title, 34, 40, { keepsWithNext: true });
    }

    /**
     * Creates the label of the total. A long word gets smaller instead of breaking.
     *
     * @protected
     * @param text - The label.
     * @param size - The size in pixels.
     * @param color - The color.
     * @returns The block.
     */
    protected override totalLabel(text: string, size: number, color: string): IDocumentBlock {
        return this.text(text, size, 18, { role: 'strong', color, keepsWords: true, minimumFit: 0.75 });
    }

    /**
     * Draws the logo on a white plate, so that it is visible on every picture.
     *
     * @protected
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The largest width of the logo.
     * @param height - The largest height of the logo.
     */
    protected drawLogoOnPlate(canvas: DocumentCanvas, x: number, y: number, width: number, height: number): void {
        const logo = this.design.settings.showLogo ? this.images.logo : null;
        const name = Math.min(width, this.type.width(this.content.author, { role: 'strong', size: 19 }) + 1);
        const size = logo ? fitInto(logo, width, height) : { width: name, height: 26 };
        canvas.fill(boxShape(x, y, size.width + 36, size.height + 28, corners(Math.min(this.style.radius, 14))), '#ffffff');
        this.drawLogo(canvas, x + 18, y + 14, size.width, size.height);
    }

    /**
     * Creates the wording below the positions in two columns.
     *
     * @protected
     * @param sections - The paragraphs with their headings.
     * @param columnGap - The distance between the columns.
     * @param rowGap - The distance between the rows before the chosen white space applies.
     * @param box - The surface or lines around each section.
     * @returns The blocks in reading order.
     */
    protected sectionGrid(sections: readonly IDocumentSection[], columnGap: number, rowGap: number, box?: IBoxStyle): IDocumentBlock[] {
        return [
            gridBlock(
                2,
                columnGap,
                this.spaced(rowGap),
                sections.map((section) => this.section(section, box)),
                { maximumRowHeight: 230, spreadsSingle: true },
            ),
        ];
    }

    /**
     * Creates the optional areas in two columns.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected override areasBlock(areas: readonly IDocumentArea[]): IDocumentBlock[] {
        return [
            gridBlock(
                2,
                28,
                this.spaced(30),
                areas.map(({ heading, body }) => solidBlock(stackBlock(9, [this.heading(heading, this.style.fontSize + 4), body]))),
            ),
        ];
    }

    /**
     * Creates the words of a customer in large letters with the rating below. Without words the heading of the area takes their place.
     *
     * @protected
     * @param area - The area with rating and words.
     * @param size - The size of the words in pixels.
     * @param longSize - The size of many words in pixels.
     * @param align - The alignment.
     * @returns The block.
     */
    protected quoteBody(area: IDocumentArea, size: number, longSize: number, align: 'left' | 'center' = 'left'): IDocumentBlock {
        const quote = this.design.settings.showQuote ? this.design.areas.quote : null;
        const own = quote !== null && quote.length > 140 ? longSize : size;
        return stackBlock(14, [
            quote === null
                ? this.display(area.heading, 17, 23, { align })
                : this.display(formatLabel(this.intl.reputation.quote, quote), own, own * 1.32, { color: this.style.emphasis, isBalanced: true, align }),
            this.ratingLine(16, align),
        ]);
    }

    /**
     * Creates the steps for a large surface in the main color.
     *
     * @protected
     * @returns The block.
     */
    protected stepsOnFill(): IDocumentBlock {
        const { isPrintFriendly, onFill, strong, tint } = this.style;
        return this.stepsBody({ text: onFill, fill: onFill, number: isPrintFriendly ? tint : strong });
    }

    // #endregion
}
