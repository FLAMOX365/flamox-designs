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
                { find: /^@flamox365\/website-model$/u, replacement: source('website-model/src/index.ts') },
            ],
        },
    },
});
