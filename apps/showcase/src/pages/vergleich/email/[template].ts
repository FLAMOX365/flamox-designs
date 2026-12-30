// #region Imports

import { findDesignTemplate } from '@flamox365/design-model';
import { renderEmail } from '@flamox365/email-blocks';
import { defaultEmailDesign, emailTemplates } from '@flamox365/email-model';
import type { APIRoute } from 'astro';
import { emailExample } from '../../../comparison/emailExample.js';
import { starterPictureUrl } from '../../../comparison/starterPicture.js';

// #endregion

const pictureId = '11111111-1111-4111-8111-111111111111';

/** A template as an email. */
export const GET: APIRoute = ({ params, url }) => {
    const { id, look } = findDesignTemplate(params['template'] ?? '');
    const html = renderEmail({
        ...emailExample,
        settings: { ...defaultEmailDesign, ...emailTemplates[id], ...look, imageId: pictureId },
        portalUrl: url.origin,
    });
    const picture = new RegExp(`cid:[^"]*${pictureId}[^"]*`, 'gu');
    return new Response(html.replace(picture, starterPictureUrl(id)), { headers: { 'content-type': 'text/html; charset=utf-8' } });
};
