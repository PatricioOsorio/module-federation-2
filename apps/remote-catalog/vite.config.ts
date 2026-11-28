import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import mfConfig from './module-federation.config';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, new URL('.', import.meta.url).pathname, '');
  const baseUrl = env['VITE_REMOTE_BASE'] ?? '/';
  const origin = env['VITE_HOST_ORIGIN'] ?? false;

  return {
    base: baseUrl,
    plugins: [react(), federation(mfConfig)],
    server: {
      port: 5174,
      strictPort: true,
      origin: 'http://localhost:5174',
    },
    preview: {
      port: 4174,
      strictPort: true,
      cors: {
        origin,
      },
    },
    build: {
      target: 'esnext',
    },
  };
});
