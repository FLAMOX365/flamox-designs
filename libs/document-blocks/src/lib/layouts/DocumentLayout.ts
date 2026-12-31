// #region Imports

import { formatLabel } from '@flamox365/design-model';
import {
    type DocumentPart,
    type IDocumentContent,
    type IDocumentFact,
    type DocumentIntl,
    type IDocumentPayment,
    type IDocumentPosition,
    type IDocumentSection,
    type IDocumentSignature,
    isPaymentDocument,
    isPlaceDocument,
    isSalesDocument,
    type SealedDocumentDesign,
} from '@flamox365/document-model';
import type { PDFImage } from 'pdf-lib';
import { boxBlock, columnsBlock, drawingBlock, gridBlock, solidBlock, stackBlock, twoColumnBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';
import { tableBlock, tableEdge, type ITableColumn, type ITableRow, type TableMode } from '../engine/blocks/tableBlock.js';
import { textBlock, type ITextOptions } from '../engine/blocks/textBlock.js';
import type { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IFlowFrame } from '../engine/DocumentFlow.js';
import type { DocumentFontRole } from '../engine/DocumentFontSet.js';
import type { IDocumentImages } from '../engine/DocumentImages.js';
import { boxShape, circleShape, corners } from '../engine/DocumentShape.js';
import { qrBlock } from '../engine/qrBlock.js';
import type { ITextRun, ITextStyle, Typesetter } from '../engine/Typesetter.js';
import type { IDocumentStyle } from './IDocumentStyle.js';

// #endregion

/** A very long word in a narrow column is printed smaller down to this share before it is divided. */
const SMALLEST_CELL_FIT = 0.7;

const STAR = 'M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z';
const STAR_COLOR = '#C98500';
const MARK_COLOR = '#8A8F96';
/** Fold marks at 105 and 210 mm, punch mark in the middle of the sheet. */
const MARKS = [
    [397, 18],
    [561, 26],
    [794, 18],
] as const;
const ADDRESS_WIDTH = 300;
/**
 * Lowest edge of the footer that every printer still reaches.
 *
 * @public
 */
export const FOOTER_BOTTOM = 1106;

/**
 * Place of the footer on every page.
 *
 * @public
 */
export interface IFooterPlace {
    /**
     * The left edge.
     *
     * @public
     * @readonly
     */
    readonly x: number;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;

    /**
     * The upper edge.
     *
     * @public
     * @readonly
     */
    readonly y: number;

    /**
     * Whether a line stands above the footer.
     *
     * @public
     * @readonly
     */
    readonly hasRule: boolean;

    /**
     * The upper edge of the page number.
     *
     * @public
     * @readonly
     */
    readonly numberY: number;
}

const FOOTER_SHARES = [0.9, 1, 1.05, 1.2] as const;
const FOOTER: IFooterPlace = { x: 94, width: 624, y: 1024, hasRule: true, numberY: 1005 };

/**
 * Everything a layout needs to draw one document.
 *
 * @public
 */
export interface IDocumentLayoutContext {
    /**
     * Everything the document says.
     *
     * @public
     * @readonly
     */
    readonly content: IDocumentContent;

    /**
     * The sealed design.
     *
     * @public
     * @readonly
     */
    readonly design: SealedDocumentDesign;

    /**
     * The finished wording around the content.
     *
     * @public
     * @readonly
     */
    readonly intl: DocumentIntl;

    /**
     * The colors and measures.
     *
     * @public
     * @readonly
     */
    readonly style: IDocumentStyle;

    /**
     * The embedded pictures.
     *
     * @public
     * @readonly
     */
    readonly images: IDocumentImages;

    /**
     * Measures texts and breaks them into lines.
     *
     * @public
     * @readonly
     */
    readonly type: Typesetter;
}

/**
 * The look of a text as difference to the usual one.
 *
 * @public
 */
export interface ITextLook extends ITextOptions {
    /**
     * The task of the text.
     *
     * @public
     * @readonly
     */
    readonly role?: DocumentFontRole;

    /**
     * The color as `#rrggbb`.
     *
     * @public
     * @readonly
     */
    readonly color?: string;

    /**
     * The additional distance between letters in pixels.
     *
     * @public
     * @readonly
     */
    readonly spacing?: number;
}

/**
 * Drawing of the total below the positions.
 *
 * @public
 */
export type TotalsMode = 'PLAIN' | 'BAR' | 'RULE' | 'TILE' | 'PILL' | 'SERIF' | 'THIN';

/**
 * Optional area of a design with its heading.
 *
 * @public
 */
export interface IDocumentArea {
    /**
     * The kind of the area.
     *
     * @public
     * @readonly
     */
    readonly key: 'CONTACT' | 'STEPS' | 'REPUTATION' | 'PLACE' | 'AWARDS';

    /**
     * The heading.
     *
     * @public
     * @readonly
     */
    readonly heading: string;

    /**
     * The content below the heading.
     *
     * @public
     * @readonly
     */
    readonly body: IDocumentBlock;
}

/**
 * Common ground of all layouts. A layout draws head, foot and cover and decides how the parts of the running content look; every part of the content reaches the page in every layout.
 *
 * Issued documents are drawn with this class as well. Change the look of new documents in `DesignLayout` or a design, never here.
 *
 * @public
 */
export abstract class DocumentLayout {
    // #region Fields

    /**
     * Distance between the parts of the running content.
     *
     * @public
     * @readonly
     */
    public abstract readonly gap: number;

    /**
     * The drawing of tables.
     *
     * @protected
     * @readonly
     */
    protected abstract readonly tableMode: TableMode;

    /**
     * The drawing of the total.
     *
     * @protected
     * @readonly
     */
    protected abstract readonly totalsMode: TotalsMode;

    /**
     * The width of the total in pixels.
     *
     * @protected
     * @readonly
     */
    protected readonly totalsWidth: number = 304;

    /**
     * Whether the areas lie on tinted ground.
     *
     * @protected
     * @readonly
     */
    protected readonly hasTintedAreas: boolean = false;

    /**
     * Everything the document says.
     *
     * @protected
     * @readonly
     */
    protected readonly content: IDocumentContent;

    /**
     * The sealed design.
     *
     * @protected
     * @readonly
     */
    protected readonly design: SealedDocumentDesign;

    /**
     * The finished wording around the content.
     *
     * @protected
     * @readonly
     */
    protected readonly intl: DocumentIntl;

    /**
     * The colors and measures.
     *
     * @protected
     * @readonly
     */
    protected readonly style: IDocumentStyle;

    /**
     * The embedded pictures.
     *
     * @protected
     * @readonly
     */
    protected readonly images: IDocumentImages;

    /**
     * Measures texts and breaks them into lines.
     *
     * @protected
     * @readonly
     */
    protected readonly type: Typesetter;

    // #endregion

    // #region Ctor

    /**
     * Takes over content, design and measures.
     *
     * @public
     * @param context - The context.
     */
    public constructor(context: IDocumentLayoutContext) {
        this.content = context.content;
        this.design = context.design;
        this.intl = context.intl;
        this.style = context.style;
        this.images = context.images;
        this.type = context.type;
    }

    // #endregion

    // #region Properties

    /**
     * Whether the first page carries an address; terms and similar documents start directly with their text.
     *
     * @protected
     * @readonly
     */
    protected get isLetter(): boolean {
        return this.content.recipient.length > 0;
    }

    /**
     * Whether the document asks for money.
     *
     * @protected
     * @readonly
     */
    protected get isPayment(): boolean {
        return isPaymentDocument(this.content.kind);
    }

    /**
     * Picture of the head; documents that ask for money show it only on request.
     *
     * @protected
     * @readonly
     */
    protected get picture(): PDFImage | null {
        const { settings } = this.design;
        return settings.showImage && (!this.isPayment || settings.imageOnInvoices) ? this.images.picture : null;
    }

    /**
     * Whether the head of the first page already introduces the contact; then no area repeats them.
     *
     * @protected
     * @readonly
     */
    protected get showsContactInHead(): boolean {
        return false;
    }

    /**
     * Place of the footer; layouts with their own proportions replace it.
     *
     * @protected
     * @readonly
     */
    protected get footer(): IFooterPlace {
        return FOOTER;
    }

    /**
     * Title with number for the head of following pages.
     *
     * @protected
     * @readonly
     */
    protected get reference(): string {
        return [this.content.title, this.content.number].filter(Boolean).join(' ');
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
    public abstract frame(pageIndex: number): IFlowFrame;

    /**
     * Draws the head of the first page.
     *
     * @public
     * @param canvas - The page.
     */
    public abstract drawFirst(canvas: DocumentCanvas): void;

    /**
     * Draws the head of the following pages.
     *
     * @public
     * @param canvas - The page.
     */
    public abstract drawFollowing(canvas: DocumentCanvas): void;

    /**
     * Draws the cover page.
     *
     * @public
     * @param canvas - The page.
     */
    public abstract drawCover(canvas: DocumentCanvas): void;

    /**
     * Room of the running content, shortened when the footer needs more lines than usual.
     *
     * @public
     * @param pageIndex - The index of the page.
     * @returns The area of the content.
     */
    public contentFrame(pageIndex: number): IFlowFrame {
        const frame = this.frame(pageIndex);
        return { ...frame, bottom: frame.bottom - this.footerRise() };
    }

    /**
     * Draws everything around the running content of one page.
     *
     * @public
     * @param canvas - The page.
     */
    public drawPage(canvas: DocumentCanvas): void {
        if (canvas.pageNumber === 1 && this.isLetter) {
            this.drawFirst(canvas);
        } else {
            this.drawFollowing(canvas);
        }
        this.drawFoot(canvas);
        if (canvas.pageNumber === 1 && this.isLetter && this.design.settings.showMarks) {
            this.drawMarks(canvas);
        }
    }

    /**
     * Draws the fold and punch marks.
     *
     * @public
     * @param canvas - The page.
     */
    public drawMarks(canvas: DocumentCanvas): void {
        for (const [y, width] of MARKS) {
            canvas.rect(0, y, width, 1, MARK_COLOR);
        }
    }

    /**
     * Running content from title to last area.
     *
     * @public
     * @returns The blocks in reading order.
     */
    public body(): IDocumentBlock[] {
        const blocks = this.isLetter ? [...this.opening()] : [this.plainTitle(), ...this.plainFacts()];
        const { parts } = this.content;
        for (let index = 0; index < parts.length; index += 1) {
            const part = parts[index]!;
            const next = parts[index + 1];
            if (part.type === 'TOTALS' && next?.type === 'PAYMENT') {
                blocks.push(...this.totalsAndPayment(part, next.payment));
                index += 1;
            } else {
                blocks.push(...this.part(part));
            }
        }
        return blocks;
    }

    /**
     * Title, salutation and introduction on the first page.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected abstract opening(): IDocumentBlock[];

    /**
     * Creates the optional areas.
     *
     * @protected
     * @param areas - The areas in reading order.
     * @returns The blocks in reading order.
     */
    protected areasBlock(areas: ReadonlyArray<IDocumentArea>): IDocumentBlock[] {
        return [
            gridBlock(
                2,
                28,
                30,
                areas.map((area) => solidBlock(stackBlock(9, [this.heading(area.heading, this.style.fontSize + 4), area.body]))),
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
    protected sectionsBlock(sections: ReadonlyArray<IDocumentSection>): IDocumentBlock[] {
        return [
            gridBlock(
                2,
                28,
                20,
                sections.map((section) => this.section(section)),
                { maximumRowHeight: 200, spreadsSingle: true },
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
    protected paymentBlock(payment: IDocumentPayment): IDocumentBlock {
        return columnsBlock(18, [{ width: 100, block: qrBlock(payment.payload, 100) }, { block: this.paymentText(payment) }], 'center');
    }

    /**
     * Creates the total together with the payment code.
     *
     * @protected
     * @param totals - The amounts.
     * @param payment - The transfer.
     * @returns The blocks in reading order.
     */
    protected totalsAndPayment(totals: Extract<DocumentPart, { type: 'TOTALS' }>, payment: IDocumentPayment): IDocumentBlock[] {
        return [this.totalsBlock(totals.rows, totals.total), ...(this.design.settings.showPaymentCode ? [this.paymentBlock(payment)] : [])];
    }

    /**
     * Creates one part of the content.
     *
     * @protected
     * @param part - The part.
     * @returns The blocks in reading order.
     */
    protected part(part: DocumentPart): IDocumentBlock[] {
        switch (part.type) {
            case 'TEXT':
                return [
                    stackBlock(
                        6,
                        part.paragraphs.map((text) => this.paragraph(text)),
                    ),
                ];
            case 'HEADING':
                return [this.heading(part.text)];
            case 'POSITIONS':
                return [this.positionsBlock(part)];
            case 'TOTALS':
                return [this.totalsBlock(part.rows, part.total)];
            case 'TABLE':
                return [this.dataTable(part)];
            case 'SECTIONS':
                return part.sections.length === 0 ? [] : this.sectionsBlock(part.sections);
            case 'CLOSING':
                return [solidBlock(this.closingBlock(part), 260)];
            case 'ACCEPTANCE':
                return [solidBlock(this.acceptanceBlock(part.heading, part.text, part.signature))];
            case 'PAYMENT':
                return this.design.settings.showPaymentCode ? [this.paymentBlock(part.payment)] : [];
            case 'NOTICE':
                return [this.text(part.text, 10.5, 15, { color: this.style.mute })];
            case 'PICTURES':
                return part.completeUpTo === undefined
                    ? [this.heading(part.heading), this.picturesBlock(part.pictures)]
                    : part.pictures.map((picture, index) => this.completePicture(picture, part.completeUpTo!, index === 0 ? part.heading : null));
            case 'TERMS':
                return [this.termsBlock(part)];
            case 'AREAS': {
                const areas = this.areas();
                return areas.length === 0 ? [] : this.areasBlock(areas);
            }
        }
    }

    // ---- texts

    /**
     * Completes the look of a text.
     *
     * @protected
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param look - The differences to the usual look.
     * @returns The complete look.
     */
    protected look(size: number, leading: number, look: ITextLook = {}): ITextStyle {
        return {
            role: look.role ?? 'regular',
            size,
            leading,
            color: look.color ?? this.colorOf(look.role),
            ...(look.spacing === undefined ? {} : { spacing: look.spacing }),
        };
    }

    /** Color of a text without an own one. */
    private colorOf(role: DocumentFontRole = 'regular'): string {
        return role === 'display' ? this.style.title : role === 'strong' ? this.style.emphasis : this.style.ink;
    }

    /**
     * The text.
     *
     * @protected
     * @param content - The text.
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param look - The differences to the usual look.
     * @returns The block.
     */
    protected text(content: string | ReadonlyArray<ITextRun>, size: number, leading: number, look: ITextLook = {}): IDocumentBlock {
        return textBlock(this.type, content, this.look(size, leading, look), look);
    }

    /**
     * Creates a paragraph of the running text.
     *
     * @protected
     * @param text - The text.
     * @returns The block.
     */
    protected paragraph(text: string): IDocumentBlock {
        return this.text(text, this.style.fontSize + 0.5, this.style.leading + 1);
    }

    /**
     * Creates a text in the quiet color.
     *
     * @protected
     * @param content - The text.
     * @param look - The differences to the usual look.
     * @returns The block.
     */
    protected quiet(content: string | ReadonlyArray<ITextRun>, look: ITextLook = {}): IDocumentBlock {
        return this.text(content, this.style.fontSize, this.style.leading, { color: this.style.mute, ...look });
    }

    /**
     * The heading.
     *
     * @protected
     * @param text - The text.
     * @param size - The size in pixels.
     * @param color - The color.
     * @returns The block.
     */
    protected heading(text: string, size: number = this.style.fontSize + 3, color?: string): IDocumentBlock {
        return this.text(text, size, size + 6, {
            role: this.style.headingRole,
            spacing: this.style.headingTracking(size) * size,
            color: color ?? this.style.title,
            keepsWithNext: true,
        });
    }

    /**
     * Creates the title of a document without an address.
     *
     * @protected
     * @returns The block.
     */
    protected plainTitle(): IDocumentBlock {
        return this.text(this.content.title, 34, 40, { role: 'display', spacing: -0.8, keepsWithNext: true });
    }

    /**
     * Facts of a document without address, which has no room for them in its head.
     *
     * @protected
     * @returns The blocks in reading order.
     */
    protected plainFacts(): IDocumentBlock[] {
        const { facts } = this.content;
        return facts.length === 0
            ? []
            : [
                  gridBlock(
                      4,
                      20,
                      8,
                      facts.map((fact) => this.fact(fact)),
                  ),
              ];
    }

    /**
     * Facts that found no room in the head, in one line.
     *
     * @protected
     * @param facts - The facts.
     * @returns The block.
     */
    protected factLine(facts: ReadonlyArray<IDocumentFact>): IDocumentBlock {
        return this.quiet(
            facts.flatMap((fact, index) => [
                { text: `${index === 0 ? '' : ' · '}${fact.label} ` },
                { text: fact.value, role: 'strong' as const, color: this.style.emphasis },
            ]),
        );
    }

    /**
     * Creates the salutation and the introduction.
     *
     * @protected
     * @returns The block.
     */
    protected salutation(): IDocumentBlock {
        const { salutation, introduction } = this.content;
        return stackBlock(
            6,
            [salutation, ...introduction].filter((text): text is string => text !== null && text.trim() !== '').map((text) => this.paragraph(text)),
        );
    }

    /**
     * Draws a block at a fixed place.
     *
     * @protected
     * @param canvas - The page.
     * @param block - The block.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @returns The height of the block.
     */
    protected put(canvas: DocumentCanvas, block: IDocumentBlock, x: number, y: number, width: number): number {
        const content = block.layout(width);
        content.paint(canvas, x, y);
        return content.height;
    }

    // ---- head and foot

    /**
     * Draws the logo at the left; without a logo the name of the organization takes its place.
     *
     * @protected
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @param height - The height in pixels.
     * @param isCentered - Whether the logo stands in the middle of the height.
     */
    protected drawLogo(canvas: DocumentCanvas, x: number, y: number, width: number, height: number, isCentered = false): void {
        const logo = this.design.settings.showLogo ? this.images.logo : null;
        const share = isCentered ? 0.5 : 0;
        if (logo) {
            const size = fitInto(logo, width, height);
            canvas.image(logo, x, y + (height - size.height) * share, size.width, size.height);
            return;
        }
        const name = this.text(this.content.author, 19, 26, { role: 'strong', isFitted: true });
        this.put(canvas, name, x, y + (height - 26) * share, width);
    }

    /**
     * Logo on the brand surface: the light one directly, the normal one on a white plate.
     *
     * @protected
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @param height - The height in pixels.
     * @param padding - The white border in pixels.
     */
    protected drawLogoOnFill(canvas: DocumentCanvas, x: number, y: number, width: number, height: number, padding: readonly [number, number] = [9, 13]): void {
        const { settings } = this.design;
        if (!settings.showLogo || (this.images.logo === null && this.images.lightLogo === null)) {
            this.put(
                canvas,
                this.text(this.content.author, 19, 26, {
                    role: 'strong',
                    isFitted: true,
                    color: this.style.onFill,
                }),
                x,
                y + padding[0],
                width,
            );
            return;
        }
        if (this.images.lightLogo !== null && this.style.hasDarkFill) {
            const size = fitInto(this.images.lightLogo, width, height);
            canvas.image(this.images.lightLogo, x, y + padding[0], size.width, size.height);
            return;
        }
        const logo = this.images.logo;
        if (logo === null) {
            return;
        }
        const size = fitInto(logo, width, height);
        if (this.style.needsLogoPlate) {
            canvas.fill(boxShape(x, y, size.width + padding[1] * 2, size.height + padding[0] * 2, corners(Math.min(this.style.radius, 14))), '#FFFFFF');
            canvas.image(logo, x + padding[1], y + padding[0], size.width, size.height);
        } else {
            canvas.image(logo, x, y + padding[0], size.width, size.height);
        }
    }

    /**
     * Address in the window of an envelope: 25 mm from the left, 45 mm from the top.
     *
     * @protected
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     */
    protected drawAddress(canvas: DocumentCanvas, x = 94, y = 184): void {
        const { style, content } = this;
        const sender = this.text(content.returnAddress, 10.5, 15, { color: style.mute, isFitted: true });
        this.put(canvas, sender, x, y, ADDRESS_WIDTH);
        const length = Math.min(ADDRESS_WIDTH, this.type.width(content.returnAddress, { role: 'regular', size: 10.5 }));
        canvas.rect(x, y + 18, length, 1, style.line);
        const isLong = content.recipient.length > 6;
        this.put(
            canvas,
            stackBlock(
                0,
                content.recipient.map((line) => this.text(line, isLong ? 13 : 14, isLong ? 17.5 : 20, { isFitted: true })),
            ),
            x,
            y + 28,
            ADDRESS_WIDTH,
        );
    }

    /**
     * The bank column is the widest, so that an IBAN stays in one line.
     *
     * @protected
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param color - The color.
     * @param gap - The distance in pixels.
     * @returns The block.
     */
    protected footerColumns(size: number, leading: number, color: string, gap: number): IDocumentBlock {
        return columnsBlock(
            gap,
            this.content.footer.map((column, index) => ({
                block: this.footerColumn(column, size, leading, color),
                share: FOOTER_SHARES[index] ?? 1,
            })),
        );
    }

    /**
     * Creates one column of the footer.
     *
     * @protected
     * @param column - The column.
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param color - The color.
     * @returns The block.
     */
    protected footerColumn(column: IDocumentSection, size: number, leading: number, color: string): IDocumentBlock {
        return stackBlock(0, [
            column.heading === null ? null : this.text(column.heading, size, leading, { role: 'strong', color }),
            ...column.paragraphs.map((line) => this.text(line, size, leading, { color, isFitted: true, minimumFit: 0.88 })),
        ]);
    }

    /**
     * Footer with four columns that ends at the lowest printable line.
     *
     * @public
     * @param canvas - The page.
     */
    public drawFoot(canvas: DocumentCanvas): void {
        const { x, width, y, hasRule, numberY } = this.footer;
        const rise = this.footerRise();
        const top = y + (hasRule ? 10 : 0) - rise;
        if (hasRule) {
            canvas.rect(x, top - 10, width, 1, this.style.line);
        }
        this.footerBlock().layout(width).paint(canvas, x, top);
        this.drawPageNumber(canvas, x, numberY - rise, width, this.style.mute);
    }

    /**
     * How far a long footer has to start above its usual place; the running content ends as much earlier.
     *
     * @protected
     * @returns The distance in pixels.
     */
    protected footerRise(): number {
        const { width, y, hasRule } = this.footer;
        const top = y + (hasRule ? 10 : 0);
        return Math.max(0, top + this.footerBlock().layout(width).height - FOOTER_BOTTOM);
    }

    private footerBlock(): IDocumentBlock {
        return this.footerColumns(9.8, 13.5, this.style.mute, 12);
    }

    /**
     * Draws the page number.
     *
     * @protected
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @param color - The color.
     * @param align - The alignment.
     */
    protected drawPageNumber(canvas: DocumentCanvas, x: number, y: number, width: number, color: string, align: 'left' | 'right' = 'right'): void {
        this.put(canvas, this.text(this.pageLabel(canvas), 10.5, 15, { color, align }), x, y, width);
    }

    /**
     * Labels a page.
     *
     * @protected
     * @param canvas - The page.
     * @returns The text.
     */
    protected pageLabel(canvas: DocumentCanvas): string {
        return formatLabel(this.intl.page.number, canvas.pageNumber, canvas.pageCount);
    }

    // ---- facts

    /**
     * Creates a fact with its label above the value.
     *
     * @protected
     * @param fact - The fact.
     * @param options - Further properties.
     * @returns The block.
     */
    protected fact(
        fact: IDocumentFact,
        options: {
            readonly label?: number;
            readonly size?: number;
            readonly color?: string;
            readonly labelColor?: string;
        } = {},
    ): IDocumentBlock {
        const { label = 11.5, size = 14, color = this.style.emphasis, labelColor = this.style.mute } = options;
        return stackBlock(0, [
            this.text(fact.label, label, label + 4.5, { color: labelColor, isFitted: true, minimumFit: 0.8 }),
            this.text(fact.value, size, size + 5, {
                role: 'strong',
                color,
                isFitted: true,
                minimumFit: 0.78,
            }),
        ]);
    }

    // ---- positions and amounts

    /**
     * Whether the table of positions needs a narrow form.
     *
     * @protected
     * @readonly
     */
    protected get isNarrow(): boolean {
        return false;
    }

    /**
     * Edge length of the picture beside a position.
     *
     * @protected
     * @readonly
     */
    protected get productPictureSize(): number {
        return this.isNarrow ? 48 : 58;
    }

    /**
     * Creates the table of positions.
     *
     * @protected
     * @param part - The part.
     * @returns The block.
     */
    protected positionsBlock({
        rows,
        currency,
        priceLabels = { unit: this.intl.positions.unitPrice, total: this.intl.positions.amount },
    }: Extract<DocumentPart, { type: 'POSITIONS' }>): IDocumentBlock {
        const { intl, style } = this;
        const cell = (text: string, align: 'left' | 'right', look: ITextLook = {}): IDocumentBlock =>
            this.text(text, style.fontSize, style.leading - 1, { align, ...look });
        const widest = (texts: ReadonlyArray<string>, minimum: number, role: DocumentFontRole = 'regular'): number =>
            Math.ceil(Math.min(128, Math.max(minimum, ...texts.map((text) => this.type.width(text, { role, size: style.fontSize }) + 1))));
        const head = (text: string): number => this.type.width(text, this.tableHead()) + 1;
        const columns = [
            {
                label: intl.positions.position,
                align: 'left',
                width: widest(
                    rows.map((row) => row.label),
                    Math.max(24, head(intl.positions.position)),
                ),
            },
            { label: intl.positions.service, align: 'left' },
            {
                label: intl.positions.quantity,
                align: 'right',
                width: Math.min(
                    96,
                    widest(
                        rows.map((row) => row.quantity),
                        head(intl.positions.quantity),
                    ),
                ),
            },
            ...(this.isNarrow
                ? []
                : [
                      {
                          label: priceLabels.unit,
                          align: 'right' as const,
                          width: widest(
                              rows.map((row) => row.unitPrice),
                              head(priceLabels.unit),
                          ),
                      },
                  ]),
            {
                label: priceLabels.total,
                align: 'right',
                width: widest(
                    rows.map((row) => row.total),
                    head(priceLabels.total),
                    'strong',
                ),
            },
        ] as const;
        return this.table(
            columns,
            rows.map((row): ITableRow => ({
                amount: row.amount,
                cells: [
                    cell(row.label, 'left', { color: style.mute }),
                    this.positionText(row),
                    cell(row.quantity, 'right'),
                    ...(this.isNarrow ? [] : [cell(row.unitPrice, 'right')]),
                    cell(row.total, 'right', { role: 'strong' }),
                ],
            })),
            currency,
        );
    }

    /**
     * Creates title, description and picture of a position.
     *
     * @protected
     * @param row - The row.
     * @returns The block.
     */
    protected positionText(row: IDocumentPosition): IDocumentBlock {
        const { style } = this;
        const isSerif = this.tableMode === 'SERIF';
        const lines =
            this.isNarrow && row.unitPrice !== '' && row.unitPrice !== row.total
                ? [...row.description, `${this.intl.positions.unitPrice} ${row.unitPrice}`]
                : row.description;
        const text = stackBlock(0, [
            this.text(row.title, style.fontSize + (isSerif ? 3 : 1), style.leading, { role: 'strong' }),
            lines.length === 0
                ? null
                : this.text(lines.join('\n'), style.fontSize - 1, style.leading - 3, {
                      color: style.mute,
                      role: isSerif ? 'italic' : 'regular',
                  }),
        ]);
        const image = this.images.products.get(row.positionNumber);
        if (!image) {
            return text;
        }
        const size = this.productPictureSize;
        const picture = drawingBlock(size, (canvas, x, y) => {
            canvas.cover(image, boxShape(x, y, size, size, corners(Math.min(style.radius, 12))));
        });
        return columnsBlock(12, [{ width: size, block: picture }, { block: text }]);
    }

    /**
     * Creates a table of texts.
     *
     * @protected
     * @param part - The part.
     * @returns The block.
     */
    protected dataTable(part: Extract<DocumentPart, { type: 'TABLE' }>): IDocumentBlock {
        const { style } = this;
        return this.table(
            part.columns.map((column, index) => ({
                label: column.label,
                align: column.align ?? 'left',
                ...(column.width === undefined ? {} : { share: column.width }),
                ...(column.align === 'right' ? { minimum: this.widestCell(part, index) } : {}),
            })),
            part.rows.map((row) => ({
                amount: null,
                cells: row.map((cell, index) => {
                    const align = part.columns[index]?.align ?? 'left';
                    return stackBlock(0, [
                        this.text(cell.text, style.fontSize, style.leading - 1, {
                            align,
                            role: cell.isStrong === true ? 'strong' : 'regular',
                            keepsWords: true,
                            minimumFit: SMALLEST_CELL_FIT,
                        }),
                        cell.note
                            ? this.text(cell.note, style.fontSize - 1.5, style.leading - 4, {
                                  align,
                                  color: style.mute,
                              })
                            : null,
                    ]);
                }),
            })),
            'EUR',
        );
    }

    /** Width of the longest amount or quantity in a column; longer texts wrap. */
    private widestCell(part: Extract<DocumentPart, { type: 'TABLE' }>, column: number): number {
        const { fontSize: size } = this.style;
        return Math.min(110, Math.max(0, ...part.rows.map((row) => this.type.width(row[column]?.text ?? '', { role: 'strong', size }))) + 1);
    }

    /**
     * Creates a table in the look of the design.
     *
     * @protected
     * @param columns - The columns.
     * @param rows - The rows.
     * @param currency - The currency of the amounts.
     * @returns The block.
     */
    protected table(columns: ReadonlyArray<ITableColumn>, rows: ReadonlyArray<ITableRow>, currency: string): IDocumentBlock {
        const { intl, style, tableMode: mode } = this;
        const amounts = new Intl.NumberFormat(intl.locale, { style: 'currency', currency });
        return tableBlock(this.type, columns, rows, {
            mode,
            head: this.tableHead(),
            headFill: mode === 'FILL' ? style.solid : mode === 'CARD' ? style.tint : null,
            headRule:
                mode === 'LINE'
                    ? { color: style.emphasis, width: 2 }
                    : mode === 'SERIF'
                      ? { color: style.emphasis, width: 1 }
                      : mode === 'AIR'
                        ? { color: style.strong, width: 1 }
                        : mode === 'CARD'
                          ? { color: style.line, width: 1 }
                          : null,
            rule: style.line,
            stripe: style.tint,
            radius: style.radius,
            carry: this.look(style.fontSize, style.leading, { role: mode === 'SERIF' ? 'italic' : 'strong' }),
            formatAmount: (cents) => amounts.format(cents / 100),
            rowSpacing: style.spacing,
            carriedFrom: (page) => formatLabel(intl.positions.carriedFrom, page),
            carriedTo: (page) => formatLabel(intl.positions.carriedTo, page),
        });
    }

    /**
     * Resolves the look of the titles of a table.
     *
     * @protected
     * @returns The complete look.
     */
    protected tableHead(): ITextStyle {
        const { style, tableMode: mode } = this;
        return this.look(style.fontSize, style.leading - 1, {
            role: mode === 'SERIF' ? 'italic' : 'strong',
            color: mode === 'FILL' ? style.onSolid : mode === 'SOFT' ? style.accent : style.emphasis,
        });
    }

    /**
     * Large title with the number of the document behind it.
     *
     * @protected
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @param spacing - The distance between letters.
     * @param numberSize - The size of the number in pixels.
     * @param numberColor - The color of the number.
     * @returns The block.
     */
    protected titleLine(size: number, leading: number, spacing: number, numberSize: number, numberColor: string = this.style.accent): IDocumentBlock {
        const number = this.content.number;
        const own = number === null ? 0 : Math.ceil(this.type.width(number, { role: 'strong', size: numberSize })) + 1;
        return {
            layout: (width) => {
                const room = width - (own === 0 ? 0 : own + 16);
                const title = this.type.fit(this.content.title, this.look(size, leading, { role: 'display', spacing }), room);
                return columnsBlock(
                    16,
                    [
                        {
                            width: Math.ceil(this.type.width(this.content.title, title)) + 1,
                            block: this.text(this.content.title, title.size, leading, {
                                role: 'display',
                                spacing: title.spacing ?? 0,
                            }),
                        },
                        ...(number === null
                            ? []
                            : [
                                  {
                                      width: own,
                                      block: this.text(number, numberSize, numberSize + 7, {
                                          role: 'strong',
                                          color: numberColor,
                                      }),
                                  },
                              ]),
                    ],
                    'baseline',
                ).layout(width);
            },
        };
    }

    /**
     * Horizontal distance that lines a text up with the first column of the table.
     *
     * @protected
     * @readonly
     */
    protected get edge(): number {
        return tableEdge(this.tableMode);
    }

    /**
     * Creates the amounts at the right.
     *
     * @protected
     * @param rows - The rows.
     * @param total - The total.
     * @returns The block.
     */
    protected totalsBlock(rows: ReadonlyArray<IDocumentFact>, total: IDocumentFact): IDocumentBlock {
        const block = this.totalsColumn(rows, total);
        return {
            layout: (width) => {
                const own = Math.min(width, this.totalsWidth);
                const content = block.layout(own);
                return { height: content.height, paint: (canvas, x, y) => content.paint(canvas, x + width - own, y) };
            },
        };
    }

    /**
     * Creates the amounts and the total.
     *
     * @protected
     * @param rows - The rows.
     * @param total - The total.
     * @returns The block.
     */
    protected totalsColumn(rows: ReadonlyArray<IDocumentFact>, total: IDocumentFact): IDocumentBlock {
        const { style, totalsMode: mode } = this;
        const inset = mode === 'BAR' ? 10 : mode === 'TILE' || mode === 'PILL' ? 18 : 0;
        const box: IBoxStyle =
            mode === 'BAR'
                ? { fill: style.fill, padding: [13, inset, 13, inset], radius: style.radius }
                : mode === 'TILE'
                  ? { fill: style.tile, padding: [15, inset, 15, inset], radius: style.radius }
                  : mode === 'PILL'
                    ? { fill: style.fill, padding: [15, inset, 15, inset], radius: Math.min(style.radius, 20) }
                    : mode === 'SERIF'
                      ? {
                            padding: [10, 0, 10, 0],
                            top: { color: style.emphasis, width: 1 },
                            bottom: { color: style.emphasis, width: 2 },
                        }
                      : {
                            padding: [10, 0, 0, 0],
                            top: {
                                color: mode === 'PLAIN' ? style.emphasis : style.strong,
                                width: mode === 'PLAIN' ? 2 : mode === 'RULE' ? 4 : 1,
                            },
                        };
        const color = mode === 'BAR' || mode === 'PILL' ? style.onFill : mode === 'TILE' ? style.onTile : mode === 'THIN' ? style.accent : style.emphasis;
        const size = mode === 'PLAIN' || mode === 'SERIF' ? 28 : mode === 'RULE' ? 26 : 21;
        return stackBlock(8, [
            rows.length === 0
                ? null
                : stackBlock(
                      6,
                      rows.map((row) =>
                          boxBlock(this.amountRow(row, style.fontSize, style.leading), {
                              padding: [0, inset, 0, inset],
                          }),
                      ),
                  ),
            boxBlock(this.totalRow(total, size, color), box),
        ]);
    }

    /**
     * Creates one amount above the total.
     *
     * @protected
     * @param row - The row.
     * @param size - The size in pixels.
     * @param leading - The height of a line in pixels.
     * @returns The block.
     */
    protected amountRow(row: IDocumentFact, size: number, leading: number): IDocumentBlock {
        const amount = Math.ceil(this.type.width(row.value, { role: 'regular', size })) + 1;
        return columnsBlock(16, [
            { block: this.text(row.label, size, leading, { color: this.style.mute }) },
            { width: amount, block: this.text(row.value, size, leading, { align: 'right' }) },
        ]);
    }

    /**
     * Creates the total.
     *
     * @protected
     * @param total - The total.
     * @param size - The size in pixels.
     * @param color - The color.
     * @returns The block.
     */
    protected totalRow(total: IDocumentFact, size: number, color: string): IDocumentBlock {
        return {
            layout: (width) => {
                const label = this.style.fontSize + 1;
                const fitted = this.type.fit(total.value, this.look(size, size + 6, { role: 'strong', spacing: -0.3 }), width - 104);
                const amount = Math.ceil(this.type.width(total.value, fitted)) + 1;
                return columnsBlock(
                    12,
                    [
                        { block: this.totalLabel(total.label, label, color) },
                        {
                            width: amount,
                            block: this.text(total.value, fitted.size, size + 6, {
                                role: 'strong',
                                color,
                                spacing: fitted.spacing ?? 0,
                                align: 'right',
                            }),
                        },
                    ],
                    'center',
                ).layout(width);
            },
        };
    }

    /**
     * Creates the label of the total.
     *
     * @protected
     * @param text - The label.
     * @param size - The size in pixels.
     * @param color - The color.
     * @returns The block.
     */
    protected totalLabel(text: string, size: number, color: string): IDocumentBlock {
        return this.text(text, size, 18, { role: 'strong', color, isBalanced: true });
    }

    /**
     * Creates the text beside a large payment code.
     *
     * @protected
     * @param payment - The transfer.
     * @param color - The color.
     * @returns The block.
     */
    protected paymentText(payment: IDocumentPayment, color?: string): IDocumentBlock {
        const { style } = this;
        const labels = this.intl.payment;
        const quiet = color ?? style.mute;
        return stackBlock(3, [
            this.heading(labels.heading, style.fontSize + 3, color),
            this.text(
                [
                    { text: `${labels.instruction}\n` },
                    { text: payment.iban, role: 'strong' },
                    {
                        text: `, ${payment.beneficiaryName}\n${labels.reference} ${payment.remittance}${payment.dueText === null ? '' : `, ${payment.dueText}`}`,
                    },
                ],
                style.fontSize,
                style.leading,
                { color: quiet },
            ),
        ]);
    }

    /**
     * Payment code next to the totals or in a side column.
     *
     * @protected
     * @param payment - The transfer.
     * @param size - The size in pixels.
     * @param isUpright - Whether the text stands below the code.
     * @returns The block.
     */
    protected compactPayment(payment: IDocumentPayment, size: number, isUpright = false): IDocumentBlock {
        const labels = this.intl.payment;
        const heading = this.heading(labels.shortHeading, this.style.fontSize + 1);
        const look = { color: this.style.mute };
        if (isUpright) {
            return stackBlock(10, [qrBlock(payment.payload, size, 7, 6), stackBlock(2, [heading, this.text(labels.shortInstruction, 11.5, 17, look)])]);
        }
        return columnsBlock(
            14,
            [
                { width: size, block: qrBlock(payment.payload, size) },
                {
                    block: stackBlock(2, [
                        heading,
                        this.text(`${labels.codeInstruction}\nIBAN ${payment.iban}\n${labels.shortReference} ${payment.remittance}`, 11.5, 17, look),
                    ]),
                },
            ],
            'center',
        );
    }

    // ---- wording below the positions

    /**
     * Creates one paragraph with its heading.
     *
     * @protected
     * @param section - The paragraph.
     * @param box - The surface or lines around it.
     * @returns The block.
     */
    protected section(section: IDocumentSection, box?: IBoxStyle): IDocumentBlock {
        const body = stackBlock(3, [
            section.heading === null ? null : this.heading(section.heading, this.style.fontSize + 1),
            ...section.paragraphs.map((text) => this.quiet(text)),
        ]);
        return box ? boxBlock(body, box) : body;
    }

    /**
     * Creates the end of a letter.
     *
     * @protected
     * @param part - The part.
     * @returns The block.
     */
    protected closingBlock(part: Extract<DocumentPart, { type: 'CLOSING' }>): IDocumentBlock {
        const { style } = this;
        const size = style.fontSize + 0.5;
        const leading = style.leading + 1;
        return stackBlock(12, [
            ...part.paragraphs.map((text) => this.paragraph(text)),
            stackBlock(0, [
                this.text(part.greeting, size, leading),
                part.name === '' ? null : this.text(part.name, size, leading, { role: 'strong' }),
                part.lines.length === 0 ? null : this.text(part.lines.join('\n'), size, leading, { color: style.mute }),
            ]),
            part.notice === null ? null : this.text(part.notice, 10.5, 15, { color: style.mute }),
        ]);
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
    protected acceptanceBlock(heading: string, text: string | null, signature: IDocumentSignature): IDocumentBlock {
        return stackBlock(3, [this.heading(heading), text === null ? null : this.quiet(text), this.signatureBlock(signature)]);
    }

    /**
     * Creates the lines for a signature.
     *
     * @protected
     * @param signature - The signature.
     * @returns The block.
     */
    protected signatureBlock(signature: IDocumentSignature): IDocumentBlock {
        const { style } = this;
        const field = (label: string): IDocumentBlock =>
            boxBlock(this.text(label, 12, 17, { color: style.mute }), {
                top: { color: style.emphasis, width: 1 },
                padding: [5, 0, 0, 0],
            });
        const image = signature.signaturePng === null ? null : this.images.attachments.get(signature.signaturePng);
        const place = signature.placeAndDate;
        return stackBlock(0, [
            drawingBlock(image ? 68 : 54, (canvas, x, y, width) => {
                const right = x + 228;
                if (image) {
                    const size = fitInto(image, width - 240, 56);
                    canvas.image(image, right, y + 64 - size.height, size.width, size.height);
                }
                if (place !== null) {
                    this.put(canvas, this.text(place, 13, 18, { isFitted: true }), x, y + (image ? 46 : 32), 200);
                }
            }),
            columnsBlock(28, [{ width: 200, block: field(this.intl.signature.placeAndDate) }, { block: field(signature.label) }]),
        ]);
    }

    /**
     * Creates cropped pictures in two columns.
     *
     * @protected
     * @param pictures - The pictures with their captions.
     * @returns The block.
     */
    protected picturesBlock(pictures: ReadonlyArray<{ readonly data: Uint8Array; readonly caption: string }>): IDocumentBlock {
        return gridBlock(
            2,
            12,
            12,
            pictures.map(({ data, caption }) => {
                const image = this.images.attachments.get(data);
                return stackBlock(5, [
                    image
                        ? drawingBlock(170, (canvas, x, y, width) => canvas.cover(image, boxShape(x, y, width, 170, corners(Math.min(this.style.radius, 18)))))
                        : null,
                    this.text(caption, 11, 15, { color: this.style.mute }),
                ]);
            }),
        );
    }

    /**
     * Picture with all its edges; the first one carries the heading so that both stay on one page.
     *
     * @protected
     * @param part - The part.
     * @param maximumHeight - The largest height in pixels.
     * @param heading - The heading.
     * @returns The block.
     */
    protected completePicture(
        { data, caption }: { readonly data: Uint8Array; readonly caption: string },
        maximumHeight: number,
        heading: string | null,
    ): IDocumentBlock {
        const image = this.images.attachments.get(data)!;
        const sizeIn = (width: number) => fitInto(image, width, maximumHeight);
        const picture: IDocumentBlock = {
            layout: (width) =>
                drawingBlock(sizeIn(width).height, (canvas, x, y) => {
                    const size = sizeIn(width);
                    canvas.image(image, x, y, size.width, size.height);
                }).layout(width),
        };
        return solidBlock(
            stackBlock(6, [heading === null ? null : this.heading(heading), picture, this.text(caption, 11, 15, { color: this.style.mute })]),
            maximumHeight + 90,
        );
    }

    /**
     * Creates the text of terms.
     *
     * @protected
     * @param part - The part.
     * @returns The block.
     */
    protected termsBlock(part: Extract<DocumentPart, { type: 'TERMS' }>): IDocumentBlock {
        const { style } = this;
        const blocks = part.blocks.map((block) => {
            const isHeading = block.headingDepth !== null;
            const size = isHeading ? (block.headingDepth! <= 2 ? 14 : 12.5) : 12;
            const leading = isHeading ? 18 : 17;
            const text = this.text(
                block.runs.map((run) => ({
                    text: run.text,
                    ...(run.strong ? { role: 'strong' as const } : {}),
                    isDeleted: run.deleted,
                })),
                size,
                leading,
                isHeading ? { role: 'strong', keepsWithNext: true } : {},
            );
            const indent = Math.max(0, block.indent - (block.marker === null ? 0 : 1)) * 14;
            const body = block.marker === null ? text : columnsMarked(this.text(block.marker, size, leading), text, Math.max(16, block.marker.length * 7));
            return boxBlock(body, { padding: [isHeading ? 5 : 0, 0, isHeading ? 3 : 8, indent] });
        });
        return this.isNarrow ? stackBlock(0, blocks) : twoColumnBlock(28, blocks, style.line);
    }

    // ---- areas

    /**
     * Selects the areas that this document shows.
     *
     * @protected
     * @returns The areas in reading order.
     */
    protected areas(): IDocumentArea[] {
        const { content, design, intl, style } = this;
        const { settings, areas } = design;
        const isOffer = content.kind === 'OFFER';
        const isAddressed = content.kind !== 'TERMS' && content.kind !== 'COMMISSION_STATEMENT';
        const list: IDocumentArea[] = [];
        if (settings.showContact && content.contact && isAddressed && !this.showsContactInHead) {
            list.push({ key: 'CONTACT', heading: intl.contact.title, body: this.contactBody(68) });
        }
        if (settings.showSteps && content.steps.length > 0 && isSalesDocument(content.kind)) {
            list.push({ key: 'STEPS', heading: intl.steps.title, body: this.stepsBody() });
        }
        if (isOffer && ((settings.showRating && areas.rating) || (settings.showQuote && areas.quote))) {
            list.push({ key: 'REPUTATION', heading: intl.reputation.title, body: this.reputationBody() });
        }
        if (settings.showPlace && areas.place && isPlaceDocument(content.kind)) {
            const { name, addressLines, openingHours } = areas.place;
            list.push({
                key: 'PLACE',
                heading: intl.place.title,
                body: this.quiet([
                    { text: name, role: 'strong', color: style.emphasis },
                    { text: `\n${[addressLines.join(', '), ...openingHours].join('\n')}` },
                ]),
            });
        }
        if (isOffer && settings.showAwards && this.images.awards.length > 0) {
            list.push({ key: 'AWARDS', heading: intl.awards.title, body: this.awardsBody() });
        }
        return list;
    }

    /**
     * Creates portrait and details of the contact.
     *
     * @protected
     * @param size - The size in pixels.
     * @returns The block.
     */
    protected contactBody(size: number): IDocumentBlock {
        const { style } = this;
        const contact = this.content.contact!;
        const text = stackBlock(0, [
            this.quiet(contact.name, { role: 'strong', color: style.emphasis }),
            ...[contact.role, contact.phone, contact.email].map((line) => (line === null ? null : this.quiet(line, { isFitted: true, minimumFit: 0.75 }))),
        ]);
        const portrait = this.images.portrait;
        return portrait === null
            ? text
            : columnsBlock(
                  14,
                  [
                      {
                          width: size,
                          block: drawingBlock(size, (canvas, x, y) =>
                              canvas.cover(
                                  portrait,
                                  style.radius > 8 ? circleShape(x, y, size) : boxShape(x, y, size, size, corners(style.radius)),
                                  [0.5, 0.2],
                              ),
                          ),
                      },
                      { block: text },
                  ],
                  'center',
              );
    }

    /**
     * Creates the numbered steps.
     *
     * @protected
     * @param look - The differences to the usual look.
     * @returns The block.
     */
    protected stepsBody(
        look: { readonly text: string; readonly fill: string; readonly number: string } = {
            text: this.style.mute,
            fill: this.style.solid,
            number: this.style.onSolid,
        },
    ): IDocumentBlock {
        return stackBlock(
            8,
            this.content.steps.map((step, index) =>
                columnsBlock(10, [
                    {
                        width: 24,
                        block: drawingBlock(24, (canvas, x, y) => {
                            canvas.fill(this.style.radius > 8 ? circleShape(x, y, 24) : boxShape(x, y, 24, 24, corners(this.style.radius)), look.fill);
                            this.put(
                                canvas,
                                this.text(String(index + 1), 12, 24, {
                                    role: 'strong',
                                    color: look.number,
                                    align: 'center',
                                }),
                                x,
                                y,
                                24,
                            );
                        }),
                    },
                    { block: boxBlock(this.quiet(step, { color: look.text }), { padding: [2, 0, 0, 0] }) },
                ]),
            ),
        );
    }

    /**
     * Creates rating and words of customers.
     *
     * @protected
     * @returns The block.
     */
    protected reputationBody(): IDocumentBlock {
        const { style } = this;
        const quote = this.design.settings.showQuote ? this.design.areas.quote : null;
        return stackBlock(8, [
            this.ratingLine(17),
            quote === null
                ? null
                : this.text(formatLabel(this.intl.reputation.quote, quote), style.fontSize + 3, style.leading + 4, {
                      role: quote.length > 160 ? 'regular' : 'strong',
                      isBalanced: true,
                  }),
        ]);
    }

    /**
     * Creates the stars with the average.
     *
     * @protected
     * @param size - The size in pixels.
     * @param align - The alignment.
     * @returns The block. `null` when there is nothing to show.
     */
    protected ratingLine(size: number, align: 'left' | 'center' = 'left'): IDocumentBlock | null {
        const rating = this.design.settings.showRating ? this.design.areas.rating : null;
        if (rating === null) {
            return null;
        }
        const { intl } = this;
        const average = new Intl.NumberFormat(intl.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating.average);
        const runs: ITextRun[] = [
            { text: formatLabel(intl.reputation.rating, average), role: 'strong', color: this.style.emphasis },
            { text: ` ${formatLabel(intl.reputation.ratingCount, new Intl.NumberFormat(intl.locale).format(rating.count))}` },
        ];
        const stars = size * 5 + 8;
        const line = this.quiet(runs);
        return {
            layout: (width) => {
                const text = runs.reduce((sum, run) => sum + this.type.width(run.text, { role: run.role ?? 'regular', size: this.style.fontSize }), 0);
                const isWrapped = stars + 10 + text > width;
                const content = line.layout(isWrapped ? width : text + 2);
                const start = align === 'center' ? (width - stars - 10 - text) / 2 : 0;
                return {
                    height: isWrapped ? size + 4 + content.height : Math.max(size, content.height),
                    paint: (canvas, x, y) => {
                        for (let index = 0; index < 5; index += 1) {
                            canvas.icon(
                                STAR,
                                x + (isWrapped ? 0 : start) + index * (size + 2),
                                y + (isWrapped ? 0 : (content.height - size) / 2),
                                size / 24,
                                STAR_COLOR,
                            );
                        }
                        content.paint(canvas, isWrapped ? x : x + start + stars + 10, isWrapped ? y + size + 4 : y);
                    },
                };
            },
        };
    }

    /**
     * Logos side by side; where the columns get too narrow for whole words, one award per line.
     *
     * @protected
     * @returns The block.
     */
    protected awardsBody(): IDocumentBlock {
        const awards = this.images.awards;
        const beside = this.awardColumns(awards);
        const below = stackBlock(
            10,
            awards.map(({ title, image }) =>
                columnsBlock(
                    12,
                    [
                        {
                            width: 72,
                            block: image === null ? stackBlock(0, []) : this.awardLogo(image, 72, this.hasTintedAreas ? 40 : fitInto(image, 72, 40).height),
                        },
                        { block: this.text(title, 11.5, 15, { color: this.style.mute, keepsWords: true }) },
                    ],
                    'center',
                ),
            ),
        );
        return {
            layout: (width) => ((width - 14 * (awards.length - 1)) / awards.length < 120 ? below.layout(width) : beside.layout(width)),
        };
    }

    private awardColumns(awards: IDocumentImages['awards']): IDocumentBlock {
        // The logos stand on one line, which is only as tall as the tallest of them.
        const height = Math.max(0, ...awards.map(({ image }) => (image ? fitInto(image, 130, 64).height : 0)));
        return columnsBlock(
            14,
            awards.map(({ title, image }) => ({
                block: stackBlock(6, [
                    image === null ? null : this.awardLogo(image, 130, height),
                    this.text(title, 11.5, 15, { color: this.style.mute, keepsWords: true }),
                ]),
            })),
        );
    }

    /** Logo on the lower edge of its box; on a tinted area on a white plate, because many logos bring a white ground. */
    private awardLogo(image: PDFImage, maximumWidth: number, height: number): IDocumentBlock {
        if (!this.hasTintedAreas) {
            return drawingBlock(height, (canvas, x, y, width) => {
                const size = fitInto(image, Math.min(width, maximumWidth), height);
                canvas.image(image, x, y + height - size.height, size.width, size.height);
            });
        }
        const inset = Math.min(9, maximumWidth / 12);
        const plate = height + inset * 2;
        return drawingBlock(plate, (canvas, x, y, width) => {
            const size = fitInto(image, Math.min(width - inset * 2, maximumWidth), height);
            canvas.fill(boxShape(x, y, width, plate, corners(Math.min(this.style.radius, 10))), '#FFFFFF');
            canvas.image(image, x + (width - size.width) / 2, y + (plate - size.height) / 2, size.width, size.height);
        });
    }

    // #endregion
}

/**
 * Scales a picture into a box without cutting it.
 *
 * @public
 * @param image - The picture.
 * @param width - The width in pixels.
 * @param height - The height in pixels.
 * @returns The size in pixels.
 */
export function fitInto(
    image: { readonly width: number; readonly height: number },
    width: number,
    height: number,
): { readonly width: number; readonly height: number } {
    const scale = Math.min(width / image.width, height / image.height);
    return { width: image.width * scale, height: image.height * scale };
}

/**
 * Text behind its bullet or number; it can continue on the next page.
 *
 * @public
 * @param marker - The bullet or number.
 * @param text - The text.
 * @param indent - The width of the marker in pixels.
 * @returns The block.
 */
export function columnsMarked(marker: IDocumentBlock, text: IDocumentBlock, indent: number): IDocumentBlock {
    return {
        layout: (width) => {
            const mark = marker.layout(indent);
            const shift = (content: ReturnType<IDocumentBlock['layout']>, isFirst: boolean): typeof content => ({
                height: Math.max(content.height, isFirst ? mark.height : 0),
                paint: (canvas, x, y) => {
                    if (isFirst) {
                        mark.paint(canvas, x, y);
                    }
                    content.paint(canvas, x + indent, y);
                },
                split: (available) => {
                    const parts = content.split?.(available) ?? null;
                    return parts && [shift(parts[0], isFirst), shift(parts[1], false)];
                },
            });
            return shift(text.layout(width - indent), true);
        },
    };
}
