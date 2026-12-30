import jsPlugin from '@eslint/js';
import nx from '@nx/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import astro from 'eslint-plugin-astro';

export default [
    jsPlugin.configs.recommended,
    ...nx.configs['flat/base'],
    ...nx.configs['flat/typescript'],
    ...nx.configs['flat/javascript'],
    ...astro.configs.recommended,
    {
        // Custom stylistic configuration with non-deprecated options
        files: ['**/*.{ts,tsx,js,jsx}'],
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'never' }],
            '@stylistic/space-before-function-paren': 'off',
        },
    },
    {
        // TypeScript checks the code of the components; the plain rule mistakes types for unused variables.
        files: ['**/*.astro'],
        rules: { 'no-unused-vars': 'off' },
    },
    {
        ignores: ['**/dist', '**/.astro/**', '**/.build/**', '**/tmp/**', '**/vite.config.*.timestamp*', '**/vitest.config.*.timestamp*', '**/eslint.config.*'],
    },
    // Avoid type-aware parsing on build/tool config files which aren't part of TS project references
    {
        files: [
            '**/*config.{js,cjs,mjs,ts,cts,mts}',
            '**/*.{config,configs}.?(c|m)js',
            '**/{vite,vitest,tailwind,webpack,rollup}.config.{js,cjs,mjs,ts,cts,mts}',
        ],
        languageOptions: {
            parserOptions: {
                // Turn off the TS project service for these files to prevent parsing errors
                projectService: false,
            },
        },
        rules: {
            // Config files often use dev-only deps
            '@nx/dependency-checks': 'off',
        },
    },
    {
        files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
        rules: {
            '@nx/enforce-module-boundaries': [
                'error',
                {
                    enforceBuildableLibDependency: true,
                    allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?js$'],
                    // The media share the directory of designs and never know each other.
                    depConstraints: [
                        { sourceTag: 'scope:design', onlyDependOnLibsWithTags: ['scope:design'] },
                        ...['website', 'booking', 'email', 'document'].map((medium) => ({
                            sourceTag: `scope:${medium}`,
                            onlyDependOnLibsWithTags: ['scope:design', `scope:${medium}`],
                        })),
                        { sourceTag: 'scope:showcase', onlyDependOnLibsWithTags: ['*'] },
                        { sourceTag: 'scope:tooling', onlyDependOnLibsWithTags: ['scope:tooling'] },
                    ],
                },
            ],
        },
    },
    {
        files: ['**/*.ts', '**/*.tsx', '**/*.cts', '**/*.mts', '**/*.js', '**/*.jsx', '**/*.cjs', '**/*.mjs'],
        // Register additional plugins and override or add rules here
        rules: {
            '@typescript-eslint/no-namespace': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    args: 'all',
                    argsIgnorePattern: '^_',
                    caughtErrors: 'all',
                    caughtErrorsIgnorePattern: '^_',
                    destructuredArrayIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                },
            ],
            'no-unused-vars': 'off',
            'no-redeclare': 'off',
        },
    },
];
