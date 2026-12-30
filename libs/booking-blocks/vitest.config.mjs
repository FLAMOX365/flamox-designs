import { defineConfig } from 'vitest/config';

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    root: import.meta.dirname,
    test: {
        environment: 'jsdom',
        include: ['src/**/*.spec.ts'],
        setupFiles: ['src/test-setup.ts'],
        server: { deps: { inline: [/@pixel-brewery\/mosaik-elements-(angular|foundation)/, /dist\/libs\/booking-blocks/] } },
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
});
