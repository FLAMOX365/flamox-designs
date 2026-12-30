// #region Imports

import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';

// #endregion

const folder = new URL('../../../../../../../dist/libs/design-model/fonts/', import.meta.url);

/** The fonts of all media at the address an application serves them. */
export const GET: APIRoute = async ({ params }) => {
    const address = new URL(params['file'] ?? '', folder);
    if (!address.href.startsWith(folder.href)) return new Response(null, { status: 404 });
    const type = address.pathname.endsWith('.css') ? 'text/css' : 'font/woff2';
    return new Response(new Uint8Array(await readFile(address)), { headers: { 'content-type': type } });
};
