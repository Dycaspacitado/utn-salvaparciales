import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          const normalizedId = id.replace(/\\/g, '/');

          if (normalizedId.includes('/node_modules/katex/')) {
            return 'vendor-katex';
          }
          if (normalizedId.includes('/node_modules/lucide-react/')) {
            return 'vendor-lucide';
          }
          if (
            normalizedId.includes('/node_modules/react/') ||
            normalizedId.includes('/node_modules/react-dom/') ||
            normalizedId.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }

          if (normalizedId.includes('/src/data/exercises/')) {
            if (normalizedId.includes('optica')) return 'data-optica';
            if (normalizedId.includes('cinematica_rigido')) return 'data-cinematica-rigido';
            if (normalizedId.includes('cinematica')) return 'data-cinematica';
            if (
              normalizedId.includes('dinamica_rigido_p1_p16') ||
              normalizedId.includes('dinamica_rigido_p17_p32') ||
              normalizedId.includes('dinamica_rigido_1')
            ) {
              return 'data-dinamica-rigido-1';
            }
            if (
              normalizedId.includes('dinamica_rigido_p33_p47') ||
              normalizedId.includes('dinamica_rigido_p48_p62') ||
              normalizedId.includes('dinamica_rigido_2')
            ) {
              return 'data-dinamica-rigido-2';
            }
            if (normalizedId.includes('/exercises/moa')) return 'data-moa';
            if (normalizedId.includes('/exercises/fluidos')) return 'data-fluidos';
            if (
              normalizedId.includes('dinamica_p80_p97') ||
              normalizedId.includes('dinamica_p98_p119')
            ) {
              return 'data-dinamica-energia';
            }
            if (
              normalizedId.includes('dinamica_p120_p136') ||
              normalizedId.includes('dinamica_p137_p152')
            ) {
              return 'data-dinamica-sistemas';
            }
            if (normalizedId.endsWith('/dinamica.ts')) return 'data-dinamica-base';
            if (normalizedId.includes('/src/data/exercises/am1/')) {
              if (normalizedId.includes('/am1/tp0')) return 'data-am1-tp0';
              if (normalizedId.includes('/am1/tp1')) return 'data-am1-tp1';
              if (normalizedId.includes('/am1/tp2_s1') || normalizedId.includes('/am1/tp2_s2')) return 'data-am1-tp2-a';
              if (normalizedId.includes('/am1/tp2_s3') || normalizedId.includes('/am1/tp2_s4') || normalizedId.includes('/am1/tp2')) return 'data-am1-tp2-b';
              if (normalizedId.includes('/am1/tp3')) return 'data-am1-tp3';
              if (normalizedId.includes('/am1/tp4_1_s1') || normalizedId.includes('/am1/tp4_1_s2')) return 'data-am1-tp4-1-a';
              if (normalizedId.includes('/am1/tp4_1_s3') || normalizedId.includes('/am1/tp4_1_s4') || normalizedId.includes('/am1/tp4_1')) return 'data-am1-tp4-1-b';
              if (normalizedId.includes('/am1/tp4_2')) return 'data-am1-tp4-2';
              if (normalizedId.includes('/am1/tp5')) return 'data-am1-tp5';
              if (normalizedId.includes('/am1/tp6')) return 'data-am1-tp6';
              if (normalizedId.includes('/am1/tp7')) return 'data-am1-tp7';
              if (normalizedId.includes('/am1/tp8_s1') || normalizedId.includes('/am1/tp8_s2')) return 'data-am1-tp8-a';
              if (normalizedId.includes('/am1/tp8_s3') || normalizedId.includes('/am1/tp8_s4') || normalizedId.includes('/am1/tp8')) return 'data-am1-tp8-b';
              return 'data-am1-index';
            }
          }
        },
      },
    },
  },
});
