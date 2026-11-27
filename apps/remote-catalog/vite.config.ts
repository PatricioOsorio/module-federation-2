import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import mfConfig from './module-federation.config';

export default defineConfig({
  plugins: [react(), federation(mfConfig)],
  server: {
    port: 5174,
    strictPort: true,
    origin: 'http://localhost:5174',
  },
  preview: {
    port: 4174,
    strictPort: true,
  },
  build: {
    target: 'esnext',
  },
});
