import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    root: '.',
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                report: resolve(__dirname, 'report.html'),
                commercial: resolve(__dirname, 'commercial.html'),
                consult: resolve(__dirname, 'consult.html'),
            },
        },
    },
    server: {
        open: true,
    }
});
