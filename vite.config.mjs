
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
    base: '/oneil-cafe/',
    build: {
        rollupOptions: {
            input: {
                index: resolve(process.cwd(), 'index.html'),
                menu: resolve(process.cwd(), 'menu.html')
            }
        }
    }
});
