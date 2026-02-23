import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    phaser: ['phaser']
                }
            }
        },
        sourcemap: true
    },
    server: {
        https: {
            key: './cert/localhost+1-key.pem',
            cert: './cert/localhost+1.pem'
        }
    }
});
