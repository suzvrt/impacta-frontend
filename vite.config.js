/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'node:path';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        // Bundle analyzer - generates stats.html
        visualizer({
            filename: 'dist/stats.html',
            open: false,
            gzipSize: true,
            brotliSize: true,
            template: 'treemap', // 'treemap', 'sunburst', 'network'
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(process.cwd(), './src'),
        },
    },
    server: {
        port: 3000,
        host: true,
        hmr: {
            overlay: false // Disable error overlay for better performance
        },
        fs: {
            // Allow serving files from one level up to the project root
            allow: ['..']
        }
    },
    build: {
        outDir: 'dist',
        // Generate source maps for better debugging
        sourcemap: true,
        // Optimize chunk splitting
        rollupOptions: {
            output: {
                manualChunks: {
                    // Vendor chunks
                    'react-vendor': ['react', 'react-dom'],
                    'ui-components': [
                        './src/components/ui/Button.tsx',
                        './src/components/ui/Card.tsx',
                        './src/components/ui/Input.tsx',
                        './src/components/ui/Select.tsx',
                        './src/components/ui/Badge.tsx',
                        './src/components/ui/Alert.tsx',
                        './src/components/ui/PageLayout.tsx',
                        './src/components/ui/ImpactScoreBar.tsx'
                    ],
                    'design-system': ['./src/styles/components.ts'],
                    'project-registration': [
                        './src/components/forms/project-registration/BasicInfoStep.tsx',
                        './src/components/forms/project-registration/ObjectivesStep.tsx',
                        './src/components/forms/project-registration/SDGStep.tsx',
                        './src/components/forms/project-registration/TargetAudienceStep.tsx',
                        './src/components/forms/project-registration/BudgetStep.tsx',
                        './src/components/forms/project-registration/MilestoneStep.tsx',
                        './src/components/forms/project-registration/DocumentStep.tsx',
                        './src/components/forms/project-registration/ImageUploadStep.tsx',
                        './src/components/forms/project-registration/VideoStep.tsx'
                    ],
                    'projects-marketplace': [
                        './src/pages/ProjectsMarketplace.tsx',
                        './src/components/projects/ProjectCard.tsx',
                        './src/components/common/ProjectsMarketplaceSkeleton.tsx'
                    ],
                    'validation': ['./src/utils/validation.ts'],
                    'router-vendor': ['react-router-dom']
                }
            }
        },
        // Performance optimizations
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true, // Remove console logs in production
                drop_debugger: true,
            },
        },
        // Bundle size warnings
        chunkSizeWarningLimit: 1000, // Warn for chunks larger than 1MB
    },
    // Pre-bundling optimizations
    optimizeDeps: {
        include: [
            'react',
            'react-dom',
            'react-router-dom'
        ],
        exclude: ['@vite/client', '@vite/env']
    },
});
