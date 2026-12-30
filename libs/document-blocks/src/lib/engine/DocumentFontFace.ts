// #region Imports

import fontkit from '@pdf-lib/fontkit';
import { CustomFontSubsetEmbedder, PDFArray, PDFHexString, PDFNumber, type PDFContext, type PDFRef } from 'pdf-lib';

// #endregion

/** Figures of the same width keep amounts below each other aligned. */
const FEATURES = { tnum: true };

interface IGlyphRun {
    readonly glyphs: ReadonlyArray<{ readonly advanceWidth: number }>;
    readonly positions: ReadonlyArray<{ readonly xAdvance: number }>;
}
interface IFontProgram {
    readonly unitsPerEm: number;
    readonly ascent: number;
    readonly descent: number;
    hasGlyphForCodePoint(codePoint: number): boolean;
    layout(text: string, features?: typeof FEATURES): IGlyphRun;
}

/**
 * Sets the hyphen without the tabular figures, because some fonts widen it to the width of a figure.
 *
 * @private
 * @param font - The parsed font, which is changed.
 * @returns The same font.
 */
function withNarrowHyphen(font: IFontProgram): IFontProgram {
    const layout = font.layout.bind(font);
    font.layout = (text, features) => {
        if (!text.includes('-')) return layout(text, features);
        const runs = text
            .split(/(-)/u)
            .filter((part) => part !== '')
            .map((part) => (part === '-' ? layout(part) : layout(part, features)));
        return { glyphs: runs.flatMap(({ glyphs }) => glyphs), positions: runs.flatMap(({ positions }) => positions) };
    };
    return font;
}

/**
 * One font file of a document. Only the letters that were printed end up in the PDF.
 *
 * @public
 */
export class DocumentFontFace {
    // #region Fields

    /**
     * The kind of the area.
     *
     * @public
     * @readonly
     */
    public readonly key: string;
    private readonly _font: IFontProgram;
    private readonly _embedder: CustomFontSubsetEmbedder;
    private readonly _runs = new Map<string, IGlyphRun>();
    private _ref: PDFRef | null = null;

    // #endregion

    // #region Ctor

    /**
     * Takes over a parsed font.
     *
     * @public
     * @param key - The name inside the PDF.
     * @param font - The parsed font.
     * @param embedder - Embeds the font into a PDF.
     */
    private constructor(key: string, font: IFontProgram, embedder: CustomFontSubsetEmbedder) {
        this.key = key;
        this._font = font;
        this._embedder = embedder;
    }

    // #endregion

    // #region Properties

    /**
     * Height above the baseline as a share of the font size.
     *
     * @public
     * @readonly
     */
    public get ascent(): number {
        return this._font.ascent / this._font.unitsPerEm;
    }

    /**
     * Depth below the baseline as a positive share of the font size.
     *
     * @public
     * @readonly
     */
    public get descent(): number {
        return -this._font.descent / this._font.unitsPerEm;
    }

    /**
     * Whether the document printed a character with this file.
     *
     * @public
     * @readonly
     */
    public get isUsed(): boolean {
        return this._ref !== null;
    }

    // #endregion

    // #region Methods

    /**
     * Reads a font file.
     *
     * @public
     * @param key - The name inside the PDF.
     * @param data - The file.
     * @param hasNarrowHyphen - Whether the hyphen stays as narrow as in running text.
     * @returns The opened font.
     */
    public static async open(key: string, data: Uint8Array, hasNarrowHyphen = false): Promise<DocumentFontFace> {
        const create = (): IFontProgram => {
            const font = fontkit.create(data) as unknown as IFontProgram;
            return hasNarrowHyphen ? withNarrowHyphen(font) : font;
        };
        // The embedder shapes the text again, so its font needs the same hyphen.
        const embedder = await CustomFontSubsetEmbedder.for({ create } as never, data, undefined, FEATURES as never);
        return new DocumentFontFace(key, create(), embedder);
    }

    /**
     * Tells whether the file contains a character.
     *
     * @public
     * @param character - The character.
     * @returns Whether it applies.
     */
    public has(character: string): boolean {
        return this._font.hasGlyphForCodePoint(character.codePointAt(0)!);
    }

    /**
     * Width of the text as a share of the font size, including kerning.
     *
     * @public
     * @param text - The text.
     * @returns The width in relation to the size of the letters.
     */
    public width(text: string): number {
        return this.run(text).positions.reduce((sum, position) => sum + position.xAdvance, 0) / this._font.unitsPerEm;
    }

    /**
     * Reference under which a page uses the font.
     *
     * @public
     * @param context - The context.
     * @returns The reference inside the PDF.
     */
    public reference(context: PDFContext): PDFRef {
        this._ref ??= context.nextRef();
        return this._ref;
    }

    /**
     * Encodes the text with kerning for the `TJ` operator.
     *
     * @public
     * @param text - The text.
     * @param context - The context.
     * @returns The object of the PDF.
     */
    public encode(text: string, context: PDFContext): PDFArray {
        const { glyphs, positions } = this.run(text);
        const codes = this._embedder.encodeText(text).asString();
        const parts = PDFArray.withContext(context);
        let pending = '';
        glyphs.forEach((glyph, index) => {
            pending += codes.slice(index * 4, index * 4 + 4);
            const kerning = Math.round(((glyph.advanceWidth - positions[index]!.xAdvance) * 1000) / this._font.unitsPerEm);
            if (kerning !== 0) {
                parts.push(PDFHexString.of(pending));
                parts.push(PDFNumber.of(kerning));
                pending = '';
            }
        });
        if (pending !== '') {
            parts.push(PDFHexString.of(pending));
        }
        return parts;
    }

    /**
     * Writes the used characters into the PDF.
     *
     * @public
     * @param context - The context.
     */
    public async embed(context: PDFContext): Promise<void> {
        if (this._ref !== null) {
            await this._embedder.embedIntoContext(context, this._ref);
        }
    }

    private run(text: string): IGlyphRun {
        let run = this._runs.get(text);
        if (!run) {
            run = this._font.layout(text, FEATURES);
            this._runs.set(text, run);
        }
        return run;
    }

    // #endregion
}
