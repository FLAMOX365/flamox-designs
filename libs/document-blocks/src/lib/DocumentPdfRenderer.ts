// #region Imports

import type { IDocumentContent, IDocumentLabels, SealedDocumentDesign } from '@flamox365/document-model';
import { PDFDocument } from 'pdf-lib';
import { createDocumentDrawing } from './designs/createDocumentDrawing.js';
import { DocumentCanvas } from './engine/DocumentCanvas.js';
import { flowBlocks, paintFlowPage } from './engine/DocumentFlow.js';
import { DocumentFontFiles } from './engine/DocumentFontFiles.js';
import { DocumentFontSet } from './engine/DocumentFontSet.js';
import { embedDesignImages } from './engine/DocumentImages.js';
import { Typesetter } from './engine/Typesetter.js';
import { createIssuedDrawing } from './issued/v1/createIssuedDrawing.js';

// #endregion

/**
 * Draws the content of a document in its sealed design as a PDF file. The same content and design always lead to the same file.
 *
 * @public
 */
export class DocumentPdfRenderer {
    // #region Fields

    /**
     * The font files of all documents.
     *
     * @private
     * @readonly
     */
    private readonly _files: DocumentFontFiles;

    // #endregion

    // #region Ctor

    /**
     * Creates a renderer that keeps the font files it has read.
     *
     * @public
     * @param files - The font files. Without a value they come from the folder of this package.
     */
    public constructor(files: DocumentFontFiles = new DocumentFontFiles()) {
        this._files = files;
    }

    // #endregion

    // #region Properties
    // #endregion

    // #region Methods

    /**
     * Draws one document.
     *
     * @public
     * @param content - Everything the document says.
     * @param design - The design the document was issued with.
     * @param labels - The finished wording around the content in the language of the document.
     * @param picture - The head picture the design refers to as PNG or JPEG file; `null` prints the design without it.
     * @returns The PDF file.
     * @throws A RangeError for an unknown design or drawing and an `UnprintableCharacterError` when an exact text contains a character no font knows.
     */
    public async render(content: IDocumentContent, design: SealedDocumentDesign, labels: IDocumentLabels, picture: Uint8Array | null = null): Promise<Buffer> {
        const drawing = design.schemaVersion === 1 ? createIssuedDrawing(design) : createDocumentDrawing(design);
        const document = await PDFDocument.create();
        const fonts = await DocumentFontSet.open(this._files, drawing.typeface, content.isExact === true, drawing.hasNarrowHyphen);
        const layout = drawing.create({
            content,
            design,
            labels,
            style: drawing.style,
            images: await embedDesignImages(document, design, picture, attachmentsOf(content)),
            type: new Typesetter(fonts),
        });

        const pages = flowBlocks(layout.body(), layout.gap, (index) => layout.contentFrame(index));
        if (design.settings.showCover && content.cover !== null) {
            layout.drawCover(new DocumentCanvas(document, fonts, 0, pages.length));
        }
        pages.forEach((page, index) => {
            const canvas = new DocumentCanvas(document, fonts, index + 1, pages.length);
            layout.drawPage(canvas);
            paintFlowPage(canvas, page);
        });

        document.setTitle(content.documentTitle);
        document.setAuthor(content.author);
        document.setLanguage(content.language === 'en' ? 'en-GB' : 'de-DE');
        document.setCreationDate(content.createdAt);
        document.setModificationDate(content.createdAt);
        if (content.keywords && content.keywords.length > 0) {
            document.setKeywords([...content.keywords]);
        }
        await fonts.embed(document.context);
        return Buffer.from(await document.save({ useObjectStreams: false }));
    }

    // #endregion
}

function attachmentsOf(content: IDocumentContent): Uint8Array[] {
    return content.parts.flatMap((part) => {
        if (part.type === 'PICTURES') return part.pictures.map(({ data }) => data);
        return part.type === 'ACCEPTANCE' && part.signature.signaturePng !== null ? [part.signature.signaturePng] : [];
    });
}
