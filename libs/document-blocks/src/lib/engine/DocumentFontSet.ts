// #region Imports

import type { PDFContext } from 'pdf-lib';
import { DocumentFontFace } from './DocumentFontFace.js';
import type { DocumentFontFiles } from './DocumentFontFiles.js';
import type { IDocumentTypeface } from './IDocumentTypeface.js';
import { typefaceFiles } from './typefaceFiles.js';
import { UnprintableCharacterError } from './UnprintableCharacterError.js';

// #endregion

/**
 * Task of a text in the document; every typeface supplies a fitting cut.
 *
 * @public
 */
export type DocumentFontRole = 'regular' | 'strong' | 'display' | 'italic';
/**
 * The order numbers the fonts inside a PDF, so it never changes.
 *
 * @public
 */
export const DOCUMENT_FONT_ROLES: ReadonlyArray<DocumentFontRole> = ['regular', 'strong', 'display', 'italic'];

/**
 * Part of a text that one font file prints.
 *
 * @public
 */
export interface IDocumentTextSegment {
    /**
     * The font file.
     *
     * @public
     * @readonly
     */
    readonly face: DocumentFontFace;

    /**
     * The text.
     *
     * @public
     * @readonly
     */
    readonly text: string;
}

/**
 * Typeface of one document. A character the typeface lacks comes from its extended file and then from Noto, so names from every supported language stay readable.
 *
 * @public
 */
export class DocumentFontSet {
    // #region Fields

    private readonly _faces: ReadonlyMap<DocumentFontRole, ReadonlyArray<DocumentFontFace>>;
    private readonly _isExact: boolean;
    private readonly _choices = new Map<string, DocumentFontFace | null>();

    // #endregion

    // #region Ctor

    /**
     * Collects the opened files.
     *
     * @public
     * @param faces - The font files of each task.
     * @param isExact - Whether to refuse a character that no font contains instead of printing a question mark.
     */
    private constructor(faces: ReadonlyMap<DocumentFontRole, ReadonlyArray<DocumentFontFace>>, isExact: boolean) {
        this._faces = faces;
        this._isExact = isExact;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Reads a font file.
     *
     * @public
     * @param files - The font files.
     * @param typeface - The cuts of the document.
     * @param isExact - Refuses a character that no font contains instead of printing a question mark.
     * @param hasNarrowHyphen - Whether the hyphen stays as narrow as in running text.
     * @returns The opened font.
     */
    public static async open(files: DocumentFontFiles, typeface: IDocumentTypeface, isExact = false, hasNarrowHyphen = false): Promise<DocumentFontSet> {
        const opened = new Map<string, Promise<DocumentFontFace>>();
        const open = (path: string): Promise<DocumentFontFace> => {
            const face =
                opened.get(path) ?? files.load(path).then((data) => DocumentFontFace.open(`F${[...opened.keys()].indexOf(path)}`, data, hasNarrowHyphen));
            opened.set(path, face);
            return face;
        };
        const entries = await Promise.all(
            DOCUMENT_FONT_ROLES.map(async (role) => {
                const paths = typefaceFiles(typeface[role]);
                return [role, await Promise.all(paths.map(open))] as const;
            }),
        );
        return new DocumentFontSet(new Map(entries), isExact);
    }

    /**
     * Tells how far letters reach above the baseline.
     *
     * @public
     * @param role - The task of the text.
     * @returns The value in relation to the size of the letters.
     */
    public ascent(role: DocumentFontRole): number {
        return this.faces(role)[0]!.ascent;
    }

    /**
     * Tells how far letters reach below the baseline.
     *
     * @public
     * @param role - The task of the text.
     * @returns The value in relation to the size of the letters.
     */
    public descent(role: DocumentFontRole): number {
        return this.faces(role)[0]!.descent;
    }

    /**
     * Measures a text in relation to its size.
     *
     * @public
     * @param text - The text.
     * @param role - The task of the text.
     * @returns The value in relation to the size of the letters.
     */
    public width(text: string, role: DocumentFontRole): number {
        return this.segments(text, role).reduce((sum, { face, text: part }) => sum + face.width(part), 0);
    }

    /**
     * Splits a text by the font file that contains its characters.
     *
     * @public
     * @param text - The text.
     * @param role - The task of the text.
     * @returns The parts in reading order.
     */
    public segments(text: string, role: DocumentFontRole): IDocumentTextSegment[] {
        const segments: Array<{ face: DocumentFontFace; text: string }> = [];
        for (const character of text) {
            const { face, printed } = this.resolve(character, role);
            const last = segments.at(-1);
            if (last?.face === face) {
                last.text += printed;
            } else {
                segments.push({ face, text: printed });
            }
        }
        return segments;
    }

    /**
     * Embeds every font file that printed at least one letter.
     *
     * @public
     * @param context - The context.
     */
    public async embed(context: PDFContext): Promise<void> {
        for (const face of new Set([...this._faces.values()].flat())) {
            await face.embed(context);
        }
    }

    private resolve(character: string, role: DocumentFontRole): { face: DocumentFontFace; printed: string } {
        const face = this.find(character, role);
        if (face) {
            return { face, printed: character };
        }
        const plain = character.normalize('NFKC');
        const isReadable = plain !== character && [...plain].every((part) => this.find(part, role));
        if (!isReadable && this._isExact) {
            throw new UnprintableCharacterError();
        }
        const replacement = isReadable ? plain : '?';
        return { face: this.find([...replacement][0]!, role) ?? this.faces(role)[0]!, printed: replacement };
    }

    private find(character: string, role: DocumentFontRole): DocumentFontFace | null {
        const key = `${role}${character}`;
        let face = this._choices.get(key);
        if (face === undefined) {
            face = this.faces(role).find((candidate) => candidate.has(character)) ?? null;
            this._choices.set(key, face);
        }
        return face;
    }

    private faces(role: DocumentFontRole): ReadonlyArray<DocumentFontFace> {
        return this._faces.get(role)!;
    }

    // #endregion
}
