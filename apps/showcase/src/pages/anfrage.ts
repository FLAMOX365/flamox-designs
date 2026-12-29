// #region Imports

import { visitParameters } from '@flamox365/website-model';
import type { APIRoute } from 'astro';
import { ShowcaseWebsite } from '../data/ShowcaseWebsite.js';

// #endregion

/** Accepts an enquiry without keeping it and leads the visitor back to the form. */
export const POST: APIRoute = async ({ request, url }) => {
    const form = await request.formData();
    const field = (name: string) => String(form.get(name) ?? '');
    const referrer = new URL(request.headers.get('referer') ?? '/', url);
    if (referrer.origin !== url.origin) return new Response(null, { status: 403 });
    const address = ShowcaseWebsite.find(referrer)?.routes.page(field('page'), field('record'), {
        [visitParameters.form]: field('kind'),
        [visitParameters.sent]: '1',
    });
    return new Response(null, { status: 303, headers: { location: address ? `${address}#${visitParameters.form}` : '/' } });
};
