import baseConfig from '../../eslint.config.mjs';

export default [
    ...baseConfig,
    // Recorded input of issued documents. Its narrow spaces are part of the content.
    { ignores: ['libs/document-blocks/tests/issued-v1/*.json', 'tests/issued-v1/*.json'] },
    {
        files: ['**/*.json'],
        rules: {
            '@nx/dependency-checks': [
                'error',
                {
                    ignoredFiles: [
                        '{projectRoot}/eslint.config.mjs',
                        '{projectRoot}/vitest.config.mjs',
                        '{projectRoot}/src/lib/testing/**/*',
                        '{projectRoot}/**/*.spec.ts',
                    ],
                },
            ],
        },
        languageOptions: {
            parser: await import('jsonc-eslint-parser'),
        },
    },
];
