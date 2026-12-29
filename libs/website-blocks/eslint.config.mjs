import baseConfig from '../../eslint.config.mjs';

export default [
    ...baseConfig,
    {
        files: ['**/*.json'],
        rules: {
            '@nx/dependency-checks': [
                'error',
                {
                    ignoredFiles: ['{projectRoot}/eslint.config.mjs', '{projectRoot}/vitest.config.mjs', '{projectRoot}/**/*.spec.ts'],
                    // The Mosaik elements expect these packages next to them.
                    ignoredDependencies: ['@floating-ui/dom', '@lit/context', '@lit/task', 'chroma-js', 'lit', 'maplibre-gl'],
                },
            ],
        },
        languageOptions: {
            parser: await import('jsonc-eslint-parser'),
        },
    },
];
