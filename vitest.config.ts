/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
        coverage: {
            thresholds: {
                statements: 95,
                branches: 80,
                functions: 80,
                lines: 95,
            },
            exclude: [
                'node_modules/**',
                'src/test/**',
                '**/*.test.tsx',
                '**/*.test.ts',
            ],
        },
    },
});
