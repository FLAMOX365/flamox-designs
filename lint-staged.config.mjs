/**
 * Lint-Staged Configuration
 *
 * @description
 * Runs linters and formatters on staged files before commit.
 * Ensures code quality without running checks on the entire codebase.
 *
 * @see https://github.com/lint-staged/lint-staged
 */

/**
 * @type {import('lint-staged').Configuration}
 */
export default {
    '**/*.{ts,js,mjs,astro}': (filenames) => {
        return [`eslint ${filenames.join(' ')} --fix`, `prettier --write ${filenames.join(' ')}`];
    },
    '**/*.{json,yml,yaml,css}': (filenames) => {
        return `prettier --write ${filenames.join(' ')}`;
    },
    '**/*.md': (filenames) => {
        return `prettier --write ${filenames.join(' ')}`;
    },
};
