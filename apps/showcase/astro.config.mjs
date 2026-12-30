// #region Imports

import node from '@astrojs/node';
import mosaik from '@pixel-brewery/mosaik-elements-astro/integration';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// #endregion

const source = (path) => fileURLToPath(new URL(`../../libs/${path}`, import.meta.url));

export default defineConfig({
    output: 'server',
    adapter: node({ mode: 'standalone' }),
    outDir: '../../dist/apps/showcase',
    server: { port: 4700 },
    devToolbar: { enabled: false },
    integrations: [mosaik({ theme: { resolver: '@flamox365/website-blocks/theme' }, setup: '@flamox365/website-blocks/setup' })],
    vite: {
        // The showcase uses the sources directly, so changes appear at once.
        resolve: {
            alias: [
                { find: /^@flamox365\/website-blocks\/(setup|theme)$/u, replacement: source('website-blocks/src/lib/$1.ts') },
                { find: /^@flamox365\/website-blocks$/u, replacement: source('website-blocks/src/index.ts') },
                { find: /^@flamox365\/(design|website|booking|email|document)-model$/u, replacement: source('$1-model/src/index.ts') },
                { find: /^@flamox365\/(email|document)-blocks$/u, replacement: source('$1-blocks/src/index.ts') },
                // The comparison shows the same example document that the tests print.
                { find: /^@examples\/document\/(.+)\.js$/u, replacement: source('document-blocks/src/lib/testing/$1.ts') },
                // Only the build of the booking blocks has compiled templates.
                { find: /^@flamox365\/booking-blocks$/u, replacement: source('../dist/libs/booking-blocks/fesm2022/flamox365-booking-blocks.mjs') },
            ],
        },
    },
});
