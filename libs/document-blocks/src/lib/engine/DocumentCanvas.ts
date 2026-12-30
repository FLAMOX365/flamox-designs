// #region Imports

import {
    asPDFNumber,
    clip,
    closePath,
    appendBezierCurve,
    endPath,
    fill,
    lineTo,
    moveTo,
    PDFDict,
    PDFName,
    PDFOperator,
    PDFOperatorNames,
    popGraphicsState,
    pushGraphicsState,
    rgb,
    setFillingColor,
    setLineWidth,
    setStrokingColor,
    stroke,
    type PDFDocument,
    type PDFImage,
    type PDFPage,
    type RGB,
} from 'pdf-lib';
import type { DocumentFontRole, DocumentFontSet } from './DocumentFontSet.js';
import { boxShape, type IDocumentBox, type IDocumentShape } from './DocumentShape.js';

// #endregion

/**
 * CSS pixels of an A4 page.
 *
 * @public
 */
export const PAGE_WIDTH = 794;
/**
 * The height of an A4 page in CSS pixels.
 *
 * @public
 */
export const PAGE_HEIGHT = 1123;
const POINTS_PER_PIXEL = 0.75;
const PAGE_SIZE: [number, number] = [595.28, 841.89];

/**
 * Gradient at 105 degrees like in the emails and booking pages.
 *
 * @public
 */
export interface IDocumentGradient {
    /**
     * The three colors from the start to the end.
     *
     * @public
     * @readonly
     */
    readonly stops: readonly [string, string, string];
}
/**
 * One color as `#RRGGBB` or a gradient.
 *
 * @public
 */
export type DocumentPaint = string | IDocumentGradient;

const GRADIENT_ANGLE = (105 * Math.PI) / 180;
const MIDDLE_STOP = 0.48;

/** The number of layers of a shade. */
const SHADE_STEPS = 64;

/**
 * Where and how one line is printed.
 *
 * @public
 */
export interface ITextPlacement {
    /**
     * The left edge.
     *
     * @public
     * @readonly
     */
    readonly x: number;

    /**
     * The distance of the baseline from the upper edge.
     *
     * @public
     * @readonly
     */
    readonly baseline: number;

    /**
     * The task of the text.
     *
     * @public
     * @readonly
     */
    readonly role: DocumentFontRole;

    /**
     * The size in pixels.
     *
     * @public
     * @readonly
     */
    readonly size: number;

    /**
     * The color as `#rrggbb`.
     *
     * @public
     * @readonly
     */
    readonly color: string;

    /**
     * The additional distance between letters in pixels.
     *
     * @public
     * @readonly
     */
    readonly spacing?: number;
}

/**
 * One page of the PDF, drawn in CSS pixels from the top left corner.
 *
 * @public
 */
export class DocumentCanvas {
    // #region Fields

    /**
     * Printed page number; the cover page has none.
     *
     * @public
     * @readonly
     */
    public readonly pageNumber: number;

    /**
     * The number of all printed pages.
     *
     * @public
     * @readonly
     */
    public readonly pageCount: number;
    private readonly _document: PDFDocument;
    private readonly _page: PDFPage;
    private readonly _fonts: DocumentFontSet;

    // #endregion

    // #region Ctor

    /**
     * Creates an empty page.
     *
     * @public
     * @param document - The PDF.
     * @param fonts - The fonts of the document.
     * @param pageNumber - The printed number of the page.
     * @param pageCount - The number of all printed pages.
     */
    public constructor(document: PDFDocument, fonts: DocumentFontSet, pageNumber: number, pageCount: number) {
        this._document = document;
        this._page = document.addPage(PAGE_SIZE);
        this._fonts = fonts;
        this.pageNumber = pageNumber;
        this.pageCount = pageCount;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Fills a shape with a color or a gradient.
     *
     * @public
     * @param shape - The shape.
     * @param paint - The color or gradient.
     * @param bounds - The area a gradient covers.
     */
    public fill(shape: IDocumentShape, paint: DocumentPaint, bounds: IDocumentBox = shape.box): void {
        if (shape.box.width <= 0 || shape.box.height <= 0) {
            return;
        }
        if (typeof paint === 'string') {
            this._page.pushOperators(pushGraphicsState(), setFillingColor(color(paint)), ...this.path(shape), fill(), popGraphicsState());
            return;
        }
        const name = this.shading(paint, bounds);
        this._page.pushOperators(
            pushGraphicsState(),
            ...this.path(shape),
            clip(),
            endPath(),
            PDFOperator.of(PDFOperatorNames.ShadingFill, [name]),
            popGraphicsState(),
        );
    }

    /**
     * Fills a rectangle.
     *
     * @public
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @param height - The height in pixels.
     * @param paint - The color or gradient.
     */
    public rect(x: number, y: number, width: number, height: number, paint: DocumentPaint): void {
        this.fill(boxShape(x, y, width, height), paint);
    }

    /**
     * Draws the outline of a shape.
     *
     * @public
     * @param shape - The shape.
     * @param paint - The color or gradient.
     * @param width - The width in pixels.
     */
    public stroke(shape: IDocumentShape, paint: string, width: number): void {
        this._page.pushOperators(
            pushGraphicsState(),
            setStrokingColor(color(paint)),
            setLineWidth(width * POINTS_PER_PIXEL),
            ...this.path(shape),
            stroke(),
            popGraphicsState(),
        );
    }

    /**
     * Draws an icon path given in its own coordinate system.
     *
     * @public
     * @param path - The path.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param scale - The factor for the size.
     * @param paint - The color or gradient.
     * @param strokeWidth - The width of an outline; without one the icon is filled.
     */
    public icon(path: string, x: number, y: number, scale: number, paint: string, strokeWidth = 0): void {
        this._page.drawSvgPath(path, {
            x: this.toX(x),
            y: this.toY(y),
            scale: scale * POINTS_PER_PIXEL,
            ...(strokeWidth > 0 ? { borderColor: color(paint), borderWidth: strokeWidth, borderLineCap: 1 } : { color: color(paint) }),
        });
    }

    /**
     * Fills the shape with the picture; what does not fit is cut off around the focus point (0 to 1).
     *
     * @public
     * @param image - The picture.
     * @param shape - The shape.
     * @param focus - The point that stays visible, from 0 to 1.
     */
    public cover(image: PDFImage, shape: IDocumentShape, focus: readonly [number, number] = [0.5, 0.5]): void {
        const { x, y, width, height } = shape.box;
        const scale = Math.max(width / image.width, height / image.height);
        const drawnWidth = image.width * scale;
        const drawnHeight = image.height * scale;
        this._page.pushOperators(pushGraphicsState(), ...this.path(shape), clip(), endPath());
        this.image(image, x - (drawnWidth - width) * focus[0], y - (drawnHeight - height) * focus[1], drawnWidth, drawnHeight);
        this._page.pushOperators(popGraphicsState());
    }

    /**
     * Draws a picture without cutting it.
     *
     * @public
     * @param image - The picture.
     * @param x - The left edge.
     * @param y - The upper edge.
     * @param width - The width in pixels.
     * @param height - The height in pixels.
     */
    public image(image: PDFImage, x: number, y: number, width: number, height: number): void {
        this._page.drawImage(image, {
            x: this.toX(x),
            y: this.toY(y + height),
            width: width * POINTS_PER_PIXEL,
            height: height * POINTS_PER_PIXEL,
        });
    }

    /**
     * Darkens an area towards its lower edge, so that light text stays readable on a picture.
     *
     * @public
     * @param box - The area in pixels.
     * @param paint - The color of the shade.
     * @param opacity - The strength at the lower edge from 0 to 1.
     */
    public shade(box: IDocumentBox, paint: string, opacity: number): void {
        const { x, y, width, height } = box;
        const strengthAt = (step: number): number => opacity * (step / SHADE_STEPS) ** 1.2;
        // Every layer reaches down to the lower edge. Stripes side by side would show fine lines between them.
        for (let step = 1; step <= SHADE_STEPS; step += 1) {
            const covered = ((step - 1) / SHADE_STEPS) * height;
            this._page.drawRectangle({
                x: this.toX(x),
                y: this.toY(y + height),
                width: width * POINTS_PER_PIXEL,
                height: (height - covered) * POINTS_PER_PIXEL,
                color: color(paint),
                opacity: 1 - (1 - strengthAt(step)) / (1 - strengthAt(step - 1)),
            });
        }
    }

    /**
     * Prints one line and returns its width.
     *
     * @public
     * @param value - The text.
     * @param placement - The place and the look.
     * @returns The printed width in pixels.
     */
    public text(value: string, placement: ITextPlacement): number {
        const { role, size, baseline, spacing = 0 } = placement;
        let x = placement.x;
        const operators = [pushGraphicsState(), setFillingColor(color(placement.color))];
        for (const { face, text } of this._fonts.segments(value, role)) {
            const context = this._document.context;
            this._page.node.setFontDictionary(PDFName.of(face.key), face.reference(context));
            operators.push(
                PDFOperator.of(PDFOperatorNames.BeginText),
                PDFOperator.of(PDFOperatorNames.SetFontAndSize, [PDFName.of(face.key), asPDFNumber(size * POINTS_PER_PIXEL)]),
                PDFOperator.of(PDFOperatorNames.SetCharacterSpacing, [asPDFNumber(spacing * POINTS_PER_PIXEL)]),
                PDFOperator.of(PDFOperatorNames.MoveText, [asPDFNumber(this.toX(x)), asPDFNumber(this.toY(baseline))]),
                PDFOperator.of(PDFOperatorNames.ShowTextAdjusted, [face.encode(text, context)]),
                PDFOperator.of(PDFOperatorNames.EndText),
            );
            x += face.width(text) * size + [...text].length * spacing;
        }
        this._page.pushOperators(...operators, popGraphicsState());
        return x - placement.x;
    }

    private path(shape: IDocumentShape): PDFOperator[] {
        return shape.steps.map((step) => {
            switch (step[0]) {
                case 'M':
                    return moveTo(this.toX(step[1]), this.toY(step[2]));
                case 'L':
                    return lineTo(this.toX(step[1]), this.toY(step[2]));
                case 'C':
                    return appendBezierCurve(this.toX(step[1]), this.toY(step[2]), this.toX(step[3]), this.toY(step[4]), this.toX(step[5]), this.toY(step[6]));
                default:
                    return closePath();
            }
        });
    }

    private shading(gradient: IDocumentGradient, box: IDocumentBox): PDFName {
        const context = this._document.context;
        const direction = [Math.sin(GRADIENT_ANGLE), -Math.cos(GRADIENT_ANGLE)] as const;
        const half = (Math.abs(box.width * direction[0]) + Math.abs(box.height * direction[1])) / 2;
        const center = [box.x + box.width / 2, box.y + box.height / 2] as const;
        const point = (side: number): [number, number] => [this.toX(center[0] + direction[0] * half * side), this.toY(center[1] + direction[1] * half * side)];
        const [first, middle, last] = gradient.stops.map((stop) => {
            const { red, green, blue } = color(stop);
            return [red, green, blue];
        }) as [number[], number[], number[]];
        const step = (from: number[], to: number[]) => ({
            FunctionType: 2,
            Domain: [0, 1],
            C0: from,
            C1: to,
            N: 1,
        });
        const shading = context.register(
            context.obj({
                ShadingType: 2,
                ColorSpace: 'DeviceRGB',
                Coords: [...point(-1), ...point(1)],
                Extend: [true, true],
                Function: {
                    FunctionType: 3,
                    Domain: [0, 1],
                    Functions: [step(first, middle), step(middle, last)],
                    Bounds: [MIDDLE_STOP],
                    Encode: [0, 1, 0, 1],
                },
            }),
        );
        const { Resources } = this._page.node.normalizedEntries();
        const group = PDFName.of('Shading');
        let shadings = Resources.lookupMaybe(group, PDFDict);
        if (!shadings) {
            shadings = context.obj({});
            Resources.set(group, shadings);
        }
        const name = shadings.uniqueKey('Shading');
        shadings.set(name, shading);
        return name;
    }

    private toX(x: number): number {
        return x * POINTS_PER_PIXEL;
    }

    private toY(y: number): number {
        return PAGE_SIZE[1] - y * POINTS_PER_PIXEL;
    }

    // #endregion
}

function color(value: string): RGB {
    const [red, green, blue] = [1, 3, 5].map((start) => Number.parseInt(value.slice(start, start + 2), 16) / 255) as [number, number, number];
    return rgb(red, green, blue);
}
