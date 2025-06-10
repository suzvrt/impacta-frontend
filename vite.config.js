import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
    ],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    // Vendor chunks
                    'react-vendor': ['react', 'react-dom'],
                    'router-vendor': ['react-router-dom'],
                    // UI components chunk
                    'ui-components': [
                        './src/components/ui/Button.tsx',
                        './src/components/ui/Input.tsx',
                        './src/components/ui/Card.tsx',
                    ],
                    // Heavy pages
                    'project-registration': ['./src/pages/ProjectRegistration.tsx'],
                    'projects-marketplace': ['./src/pages/ProjectsMarketplace.tsx'],
                },
            },
        },
        // Optimize chunk size
        chunkSizeWarningLimit: 1000,
        // Enable source maps for production debugging
        sourcemap: true,
    },
    // Development optimizations
    server: {
        hmr: {
            overlay: false, // Disable error overlay for better performance
        },
    },
    // Pre-bundling optimizations
    optimizeDeps: {
        include: ['react', 'react-dom', 'react-router-dom'],
        exclude: ['@vite/client', '@vite/env'],
    },
});
