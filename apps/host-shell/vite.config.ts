import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import mfConfig from './module-federation.config';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, new URL('.', import.meta.url).pathname, '');
  const remoteCatalogEntry = env['VITE_REMOTE_CATALOG_ENTRY'] ?? 'http://localhost:5174/mf-manifest.json';

  return {
    plugins: [react(), federation(mfConfig(remoteCatalogEntry))],
    server: {
      port: 5173,
      strictPort: true,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
    build: {
      target: 'esnext',
    },
  };
});
