// #region Imports

import { findDesignTemplate } from '@flamox365/design-model';
import { currentLayoutVersion, DocumentPdfRenderer } from '@flamox365/document-blocks';
import { defaultDocumentDesign, documentTemplateLook, documentTemplates } from '@flamox365/document-model';
import type { APIRoute } from 'astro';
import { germanLabels } from '@examples/document/germanLabels.js';
import { readIssuedFixture } from '@examples/document/readIssuedFixture.js';
import { starterPictureFile } from '../../../comparison/starterPicture.js';

// #endregion

const renderer = new DocumentPdfRenderer();

/** A template as an offer. */
export const GET: APIRoute = async ({ params }) => {
    const { id, look } = findDesignTemplate(params['template'] ?? '');
    const { contents, designs } = readIssuedFixture();
    const { areas, productImages } = designs['full']!;
    const file = await renderer.render(
        contents['OFFER']!,
        {
            schemaVersion: 2,
            designVersion: 1,
            layoutVersion: currentLayoutVersion(look.design),
            settings: {
                ...defaultDocumentDesign,
                ...documentTemplates[id],
                ...documentTemplateLook(look),
                imageId: '11111111-1111-4111-8111-111111111111',
            },
            brandColor: null,
            logo: null,
            lightLogo: null,
            areas,
            productImages,
        },
        germanLabels,
        documentTemplates[id].showImage ? await starterPictureFile(id) : null,
    );
    return new Response(new Uint8Array(file), { headers: { 'content-type': 'application/pdf' } });
};
