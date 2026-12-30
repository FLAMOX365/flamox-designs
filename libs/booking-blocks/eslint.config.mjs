import baseConfig from '../../eslint.config.mjs';

export default [
    ...baseConfig,
    {
        files: ['**/*.json'],
        rules: {
            '@nx/dependency-checks': [
                'error',
                {
                    ignoredFiles: [
                        '{projectRoot}/eslint.config.mjs',
                        '{projectRoot}/vitest.config.mjs',
                        '{projectRoot}/src/test-setup.ts',
                        '{projectRoot}/**/*.spec.ts',
                    ],
                    // Every built Angular package needs them, although no source file names them.
                    ignoredDependencies: ['rxjs', 'tslib'],
                },
            ],
        },
        languageOptions: {
            parser: await import('jsonc-eslint-parser'),
        },
    },
];
