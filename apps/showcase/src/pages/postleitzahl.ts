import type { APIRoute } from 'astro';

/** The invented sites have invented postcodes, so every position gets the one of the first site. */
export const POST: APIRoute = () => Response.json({ postcode: '12345' });
