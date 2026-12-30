import { defineConfig } from 'vitest/config';

export default defineConfig({
    root: import.meta.dirname,
    test: {
        name: 'designs-tooling',
        environment: 'node',
        include: ['src/**/*.spec.ts'],
        maxWorkers: 1,
        fileParallelism: false,
    },
});
