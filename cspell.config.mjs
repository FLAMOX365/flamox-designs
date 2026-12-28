export default {
    version: '0.2',
    language: 'en,en-GB',
    dictionaryDefinitions: [
        {
            name: 'cspell.words',
            path: './cspell.words.txt',
            addWords: true,
        },
    ],
    dictionaries: ['cspell.words'],
    // Visitors and users read German; those texts live next to the English code and are not part of this check.
    files: [
        '**/*.md',
        '**/*.mjs',
        '.github/**/*.yml',
        '*.json',
        'libs/*/*.json',
        'libs/website-blocks/src/**/*.ts',
        'libs/website-model/src/lib/{fields,preview,routes,theme}/**/*.ts',
    ],
    ignorePaths: ['node_modules', 'dist', 'coverage', '/cspell.words.txt', '/cspell.config.mjs', '/yarn.lock', '**/*.spec.ts'],
    // Texts in quotes can be German.
    ignoreRegExpList: ["/'[^'\\n]*'/g", '/`[^`\\n]*`/g', '/„[^“]*“/g'],
};
