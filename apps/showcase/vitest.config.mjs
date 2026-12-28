import { getViteConfig } from 'astro/config';

export default getViteConfig(
    {
        root: import.meta.dirname,
        test: {
            environment: 'node',
            include: ['src/**/*.spec.ts'],
            server: { deps: { inline: [/@fontsource-variable/u] } },
            coverage: {
                reporter: ['text', 'json', 'html'],
            },
        },
    },
    { root: import.meta.dirname },
);
